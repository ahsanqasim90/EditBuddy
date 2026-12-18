import { createHmac, timingSafeEqual } from "node:crypto";
import { and, eq, gte, sql } from "drizzle-orm";
import { cookies } from "next/headers";
import { getGoogleAuthConfig } from "@/app/chatgpt-auth";
import { getDbOrNull } from "@/db";
import { creditLedger, subscriptions } from "@/db/schema";
import { PLAN_BY_ID, type PlanId } from "@/lib/plans";

type BillingIdentity = { userId: string; email: string };
export const billingCookieName = "xenvora_billing";

type SubscriptionRecord = {
  userId: string;
  email: string;
  planId: string;
  status: string;
  creditsRemaining: number;
  creditsAllowance: number;
  currentPeriodStart: string;
  currentPeriodEnd: string | null;
  createdAt: string;
  updatedAt: string;
};

type BillingCookiePayload = SubscriptionRecord & { exp: number };

function nextPeriodEnd() {
  const date = new Date();
  date.setUTCMonth(date.getUTCMonth() + 1);
  return date.toISOString();
}

function defaultSubscription(identity: BillingIdentity): SubscriptionRecord {
  const now = new Date().toISOString();
  return {
    userId: identity.userId,
    email: identity.email,
    planId: "free",
    status: "active",
    creditsRemaining: PLAN_BY_ID.free.credits,
    creditsAllowance: PLAN_BY_ID.free.credits,
    currentPeriodStart: now,
    currentPeriodEnd: nextPeriodEnd(),
    createdAt: now,
    updatedAt: now,
  };
}

function billingSecret() {
  return getGoogleAuthConfig()?.authSecret ?? null;
}

function signBillingRecord(record: SubscriptionRecord) {
  const secret = billingSecret();
  if (!secret) return null;
  const periodEnd = record.currentPeriodEnd ? new Date(record.currentPeriodEnd).getTime() : Date.now() + 30 * 24 * 60 * 60 * 1000;
  const payload: BillingCookiePayload = { ...record, exp: periodEnd };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", secret).update(`billing.${encoded}`).digest("base64url");
  return `${encoded}.${signature}`;
}

function verifyBillingRecord(token: string, identity: BillingIdentity): SubscriptionRecord | null {
  const secret = billingSecret();
  if (!secret) return null;
  const [encoded, signature, extra] = token.split(".");
  if (!encoded || !signature || extra) return null;
  const expected = createHmac("sha256", secret).update(`billing.${encoded}`).digest("base64url");
  const receivedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (receivedBuffer.length !== expectedBuffer.length || !timingSafeEqual(receivedBuffer, expectedBuffer)) return null;
  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as BillingCookiePayload;
    if (payload.exp <= Date.now() || payload.userId !== identity.userId) return null;
    if (!Number.isInteger(payload.creditsRemaining) || !Number.isInteger(payload.creditsAllowance)) return null;
    return { ...payload, email: identity.email };
  } catch {
    return null;
  }
}

async function getCookieSubscription(identity: BillingIdentity) {
  const token = (await cookies()).get(billingCookieName)?.value;
  return token ? verifyBillingRecord(token, identity) : null;
}

async function setCookieSubscription(record: SubscriptionRecord) {
  const token = signBillingRecord(record);
  if (!token) throw new Error("Secure billing session is unavailable.");
  (await cookies()).set(billingCookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 32 * 24 * 60 * 60,
  });
}

export async function getOrCreateSubscription(identity: BillingIdentity): Promise<SubscriptionRecord> {
  const db = await getDbOrNull();
  if (!db) return (await getCookieSubscription(identity)) ?? defaultSubscription(identity);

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
  const db = await getDbOrNull();
  if (!db) {
    const record = (await getCookieSubscription(identity)) ?? defaultSubscription(identity);
    if (record.creditsRemaining < amount) return null;
    const updated = {
      ...record,
      creditsRemaining: record.creditsRemaining - amount,
      updatedAt: new Date().toISOString(),
    };
    await setCookieSubscription(updated);
    return updated;
  }

  await getOrCreateSubscription(identity);
  const updated = await db.update(subscriptions).set({
    creditsRemaining: sql`${subscriptions.creditsRemaining} - ${amount}`,
    updatedAt: new Date().toISOString(),
  }).where(and(eq(subscriptions.userId, identity.userId), gte(subscriptions.creditsRemaining, amount))).returning();
  if (!updated[0]) return null;
  await db.insert(creditLedger).values({ userId: identity.userId, delta: -amount, reason: "transcription", reference });
  return updated[0];
}

export async function refundCredits(identity: BillingIdentity, amount: number, reference: string) {
  const db = await getDbOrNull();
  if (!db) {
    const record = (await getCookieSubscription(identity)) ?? defaultSubscription(identity);
    await setCookieSubscription({
      ...record,
      creditsRemaining: Math.min(record.creditsAllowance, record.creditsRemaining + amount),
      updatedAt: new Date().toISOString(),
    });
    return;
  }

  await db.update(subscriptions).set({
    creditsRemaining: sql`MIN(${subscriptions.creditsAllowance}, ${subscriptions.creditsRemaining} + ${amount})`,
    updatedAt: new Date().toISOString(),
  }).where(eq(subscriptions.userId, identity.userId));
  await db.insert(creditLedger).values({ userId: identity.userId, delta: amount, reason: "transcription_refund", reference });
}
