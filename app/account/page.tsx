import { ArrowLeft, ArrowUpRight, Check, Coins, LockKeyhole, LogOut, Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { chatGPTSignInPath, chatGPTSignOutPath, getChatGPTUser } from "@/app/chatgpt-auth";
import { getOrCreateSubscription } from "@/lib/billing";
import { PLAN_BY_ID, isPlanId } from "@/lib/plans";
import "./account.css";
import "./auth-error.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Account & Plans",
  description: "Manage your Xenvora Digital account, caption credits and subscription plan.",
  robots: { index: false, follow: false, nocache: true },
};

function initials(value: string) {
  return value.split(/\s|@/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "XD";
}

const AUTH_ERRORS: Record<string, string> = {
  google_not_configured: "Google sign-in is being connected. The app owner needs to add the Google OAuth credentials in Vercel.",
  google_cancelled: "Google sign-in was cancelled. You can try again whenever you are ready.",
  invalid_state: "That sign-in attempt expired. Please start again.",
  token_exchange_failed: "Google could not complete sign-in. Please retry.",
  profile_failed: "Google profile access failed. Please retry.",
  unverified_email: "Please use a verified Google email address.",
  session_failed: "A secure session could not be created. Please retry.",
  email_not_configured: "Email sign-in is not connected yet. Please use Google for now.",
};

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ plan?: string; auth_error?: string }> }) {
  const user = await getChatGPTUser();
  const signIn = chatGPTSignInPath("/studio");
  const googleSignIn = signIn;
  const params = await searchParams;
  const requested = params.plan;
  const authError = params.auth_error ? AUTH_ERRORS[params.auth_error] : null;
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
            {authError && <p className="auth-error" role="alert">{authError}</p>}
            <div className="free-plan-callout">
              <span><Sparkles size={15} /> FREE PLAN INCLUDED</span>
              <strong>15 minutes of transcription every month</strong>
              <p>Voice-synced captions, Scrutinize, caption styles and SRT export are ready from your first login.</p>
            </div>
            <div className="auth-methods">
              <a className="google-auth" href={googleSignIn} target="_top"><span className="google-mark" aria-hidden="true">G</span> Continue with Google <ArrowUpRight size={16} /></a>
              <div className="auth-divider"><span>or</span></div>
              <a className="email-auth" href="/account?auth_error=email_not_configured" target="_top"><Mail size={17} /> Continue with email <ArrowUpRight size={16} /></a>
            </div>
            <p className="existing-account">Already have an account? <a href={signIn} target="_top">Log in</a></p>
            <p className="auth-footnote"><LockKeyhole size={13} /> Secure sign-in. Xenvora never stores your Google or email password.</p>
          </div>
        )}
      </section>
    </main>
  );
}
