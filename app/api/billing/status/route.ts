import { getChatGPTUser } from "@/app/chatgpt-auth";
import { getOrCreateSubscription } from "@/lib/billing";
import { CREDIT_DESCRIPTION, PLAN_BY_ID, isPlanId } from "@/lib/plans";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Sign in required." }, { status: 401 });
  const subscription = await getOrCreateSubscription(user);
  const planId = isPlanId(subscription.planId) ? subscription.planId : "free";
  return Response.json({
    plan: PLAN_BY_ID[planId],
    status: subscription.status,
    creditsRemaining: subscription.creditsRemaining,
    creditsAllowance: subscription.creditsAllowance,
    upgradeRequired: subscription.creditsRemaining <= 0,
    upgradeUrl: "/#pricing",
    currentPeriodEnd: subscription.currentPeriodEnd,
    creditDescription: CREDIT_DESCRIPTION,
  }, { headers: { "Cache-Control": "no-store" } });
}
