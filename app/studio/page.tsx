import { ArrowLeft, Coins, LogOut } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { chatGPTSignOutPath, requireChatGPTUser } from "@/app/chatgpt-auth";
import { getOrCreateSubscription } from "@/lib/billing";
import { PLAN_BY_ID, isPlanId } from "@/lib/plans";
import "./studio.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Creative Caption Studio",
  description: "Private Xenvora Digital workspace for transcribing, styling and exporting video captions.",
  robots: { index: false, follow: false, nocache: true },
};

function initials(value: string) {
  return value.split(/\s|@/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "XD";
}

export default async function StudioPage() {
  const user = await requireChatGPTUser("/studio");
  const subscription = await getOrCreateSubscription(user);
  const plan = PLAN_BY_ID[isPlanId(subscription.planId) ? subscription.planId : "free"];
  return (
    <main className="studio-shell">
      <header className="studio-bar">
        <Link href="/" className="studio-back"><ArrowLeft size={16} /> Xenvora Digital</Link>
        <div className="studio-context"><span>Creative studio</span><strong>Untitled caption project</strong></div>
        <div className="studio-account">
          <Link className="studio-state" href="/account" title="Open plans and credits"><i /><strong>{plan.name}</strong><Coins size={13} /> {subscription.creditsRemaining} credits</Link>
          <div className="studio-user"><span>{initials(user.displayName)}</span><small>{user.displayName}</small><a href={chatGPTSignOutPath("/")} target="_top" aria-label="Sign out"><LogOut size={15} /></a></div>
        </div>
      </header>
      <iframe className="studio-frame" src="/editor/?embedded=1" title="Xenvora caption studio" allow="clipboard-write" />
    </main>
  );
}
