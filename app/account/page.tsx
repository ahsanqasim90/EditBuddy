import { ArrowLeft, ArrowUpRight, Check, Coins, LockKeyhole, LogOut, Mail, Sparkles } from "lucide-react";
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
  const googleSignIn = `${signIn}&method=google`;
  const emailSignIn = `${signIn}&method=email`;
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
            <p className="account-kicker"><span /> START ON FREE</p>
            <h1>Create your<br /><em>caption space.</em></h1>
            <p className="account-intro">Sign up or log in below. Every new account starts on the Free plan with 15 transcription credits each month—no card required.</p>
            <div className="free-plan-callout">
              <span><Sparkles size={15} /> FREE PLAN INCLUDED</span>
              <strong>15 minutes of transcription every month</strong>
              <p>Voice-synced captions, Scrutinize, caption styles and SRT export are ready from your first login.</p>
            </div>
            <div className="auth-methods">
              <a className="google-auth" href={googleSignIn} target="_top"><span className="google-mark" aria-hidden="true">G</span> Continue with Google <ArrowUpRight size={16} /></a>
              <div className="auth-divider"><span>or</span></div>
              <a className="email-auth" href={emailSignIn} target="_top"><Mail size={17} /> Continue with email <ArrowUpRight size={16} /></a>
            </div>
            <p className="existing-account">Already have an account? <a href={signIn} target="_top">Log in</a></p>
            <p className="auth-footnote"><LockKeyhole size={13} /> Secure sign-in. Xenvora never stores your Google or email password.</p>
          </div>
        )}
      </section>
    </main>
  );
}
