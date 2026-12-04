import { ArrowLeft, ArrowUpRight, Check, Coins, LockKeyhole, LogOut, Sparkles } from "lucide-react";
import Link from "next/link";
import { chatGPTSignInPath, chatGPTSignOutPath, getChatGPTUser } from "@/app/chatgpt-auth";
import { getOrCreateSubscription } from "@/lib/billing";
import { PLAN_BY_ID, isPlanId } from "@/lib/plans";
import "./account.css";

export const dynamic = "force-dynamic";

function initials(value: string) {
  return value.split(/\s|@/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "XD";
}

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const user = await getChatGPTUser();
  const signIn = chatGPTSignInPath("/studio");
  const requested = (await searchParams).plan;
  const requestedPlan = isPlanId(requested) ? PLAN_BY_ID[requested] : null;
  const subscription = user ? await getOrCreateSubscription(user) : null;
  const currentPlanId = subscription && isPlanId(subscription.planId) ? subscription.planId : "free";
  const currentPlan = PLAN_BY_ID[currentPlanId];
  const creditPercent = subscription ? Math.max(0, Math.min(100, (subscription.creditsRemaining / subscription.creditsAllowance) * 100)) : 100;

  return (
    <main className="account-shell">
      <Link className="account-brand" href="/" aria-label="Back to Xenvora Digital">
        <span className="account-mark"><i /><i /></span>
        <span>Xenvora Digital <small>by Edit Buddy</small></span>
      </Link>

      <section className="account-visual">
        <img src="/brand/creator-portrait.png" alt="Creator recording in the Xenvora studio" />
        <div className="visual-wash" />
        <div className="visual-caption"><small>YOUR WORDS / YOUR WORKSPACE</small><strong>MAKE<br /><em>EVERY WORD</em><br />LAND.</strong></div>
        <div className="secure-note"><LockKeyhole size={15} /> Secure account access</div>
      </section>

      <section className="account-content">
        <Link className="back-link" href="/"><ArrowLeft size={15} /> Back to home</Link>
        {user ? (
          <div className="member-panel">
            <p className="account-kicker"><span /> ACCOUNT READY</p>
            <h1>Welcome back.<br /><em>Your studio is waiting.</em></h1>
            <div className="profile-card">
              <div className="profile-avatar">{initials(user.displayName)}</div>
              <div><small>SIGNED IN AS</small><strong>{user.displayName}</strong><span>{user.email}</span></div>
              <Check className="profile-check" size={19} />
            </div>
            {subscription && (
              <div className="billing-card">
                <div className="billing-card-head">
                  <div><small>CURRENT PLAN</small><strong>{currentPlan.name}</strong></div>
                  <span><Coins size={15} /> {subscription.creditsRemaining} / {subscription.creditsAllowance} credits</span>
                </div>
                <div className="credit-track" aria-label={`${subscription.creditsRemaining} of ${subscription.creditsAllowance} credits remaining`}><i style={{ width: `${creditPercent}%` }} /></div>
                <p>1 credit covers up to one minute of transcription. Your balance resets on {subscription.currentPeriodEnd ? new Date(subscription.currentPeriodEnd).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" }) : "your next billing date"}.</p>
              </div>
            )}
            {requestedPlan && requestedPlan.id !== currentPlanId && (
              <div className="upgrade-choice" id="payment-setup">
                <span>SELECTED PLAN</span>
                <strong>{requestedPlan.name} · Rs. {requestedPlan.monthlyPrice.toLocaleString("en-PK")}/month</strong>
                <p>Your plan is selected. Secure recurring checkout will be enabled after the Pakistani payment gateway account is connected; no charge has been made.</p>
                <Link href="/#pricing">Compare plans</Link>
              </div>
            )}
            <a className="account-primary" href="/studio">Open creative studio <ArrowUpRight size={18} /></a>
            <Link className="account-secondary" href="/#pricing"><Coins size={15} /> Plans &amp; credits</Link>
            <a className="account-secondary" href={chatGPTSignOutPath("/")} target="_top"><LogOut size={15} /> Sign out</a>
          </div>
        ) : (
          <div className="guest-panel">
            <p className="account-kicker"><span /> YOUR CREATIVE SPACE</p>
            <h1>Sign in.<br /><em>Stay in flow.</em></h1>
            <p className="account-intro">One secure account keeps the studio personal and your transcription tools protected.</p>
            <div className="auth-options">
              <article>
                <Sparkles size={22} />
                <div><small>ALREADY CREATING?</small><h2>Welcome back.</h2><p>Continue to your caption workspace.</p></div>
                <a href={signIn} target="_top">Sign in with ChatGPT <ArrowUpRight size={16} /></a>
              </article>
              <article className="signup-card">
                <span className="new-badge">NEW</span>
                <LockKeyhole size={22} />
                <div><small>NEW TO XENVORA?</small><h2>Create your account.</h2><p>Start with secure ChatGPT identity—no separate Xenvora password.</p></div>
                <a href={signIn} target="_top">Create free account <ArrowUpRight size={16} /></a>
              </article>
            </div>
            <p className="auth-footnote"><LockKeyhole size={13} /> Authentication is securely handled by ChatGPT. Xenvora never stores your password.</p>
          </div>
        )}
      </section>
    </main>
  );
}
