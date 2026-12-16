import { and, eq, gte, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { creditLedger, subscriptions } from "@/db/schema";
import { PLAN_BY_ID, type PlanId } from "@/lib/plans";

type BillingIdentity = { userId: string; email: string };

function nextPeriodEnd() {
  const date = new Date();
  date.setUTCMonth(date.getUTCMonth() + 1);
  return date.toISOString();
}

export async function getOrCreateSubscription(identity: BillingIdentity) {
  const db = await getDb();
  let record = await db.query.subscriptions.findFirst({ where: eq(subscriptions.userId, identity.userId) });
  if (!record) {
    await db.insert(subscriptions).values({
      userId: identity.userId,
      email: identity.email,
      planId: "free",
      status: "active",
      creditsRemaining: PLAN_BY_ID.free.credits,
      creditsAllowance: PLAN_BY_ID.free.credits,
      currentPeriodEnd: nextPeriodEnd(),
    }).onConflictDoNothing();
    record = await db.query.subscriptions.findFirst({ where: eq(subscriptions.userId, identity.userId) });
  }
  if (!record) throw new Error("Unable to create the subscription account.");

  if (record.currentPeriodEnd && new Date(record.currentPeriodEnd).getTime() <= Date.now()) {
    const planId = (record.planId in PLAN_BY_ID ? record.planId : "free") as PlanId;
    const allowance = PLAN_BY_ID[planId].credits;
    const periodEnd = nextPeriodEnd();
    await db.update(subscriptions).set({
      creditsRemaining: allowance,
      creditsAllowance: allowance,
      currentPeriodStart: new Date().toISOString(),
      currentPeriodEnd: periodEnd,
      updatedAt: new Date().toISOString(),
    }).where(eq(subscriptions.userId, identity.userId));
    return { ...record, creditsRemaining: allowance, creditsAllowance: allowance, currentPeriodEnd: periodEnd };
  }
  return record;
}

export async function reserveCredits(identity: BillingIdentity, amount: number, reference: string) {
  await getOrCreateSubscription(identity);
  const db = await getDb();
  const updated = await db.update(subscriptions).set({
    creditsRemaining: sql`${subscriptions.creditsRemaining} - ${amount}`,
    updatedAt: new Date().toISOString(),
  }).where(and(eq(subscriptions.userId, identity.userId), gte(subscriptions.creditsRemaining, amount))).returning();
  if (!updated[0]) return null;
  await db.insert(creditLedger).values({ userId: identity.userId, delta: -amount, reason: "transcription", reference });
  return updated[0];
}

export async function refundCredits(identity: BillingIdentity, amount: number, reference: string) {
  const db = await getDb();
  await db.update(subscriptions).set({
    creditsRemaining: sql`MIN(${subscriptions.creditsAllowance}, ${subscriptions.creditsRemaining} + ${amount})`,
    updatedAt: new Date().toISOString(),
  }).where(eq(subscriptions.userId, identity.userId));
  await db.insert(creditLedger).values({ userId: identity.userId, delta: amount, reason: "transcription_refund", reference });
}
