export type PlanId = "free" | "creator" | "pro" | "studio";

export type Plan = {
  id: PlanId;
  name: string;
  audience: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  annualTotal: number;
  credits: number;
  recommended?: boolean;
  features: string[];
};

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    audience: "Try the full caption workflow",
    monthlyPrice: 0,
    annualMonthlyPrice: 0,
    annualTotal: 0,
    credits: 15,
    features: [
      "15 transcription credits every month",
      "Roman Urdu, Urdu, Hindi and English",
      "Scrutinize fillers and repetitions",
      "Caption styles and SRT export",
      "Xenvora-branded video exports",
    ],
  },
  {
    id: "creator",
    name: "Creator",
    audience: "For regular reels and short-form posts",
    monthlyPrice: 1499,
    annualMonthlyPrice: 1199,
    annualTotal: 14388,
    credits: 120,
    features: [
      "120 transcription credits every month",
      "Everything in Free",
      "1080p watermark-free exports",
      "Custom fonts and saved caption styles",
      "Personal word dictionary",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    audience: "For editors and growing creators",
    monthlyPrice: 3499,
    annualMonthlyPrice: 2799,
    annualTotal: 33588,
    credits: 600,
    recommended: true,
    features: [
      "600 transcription credits every month",
      "Everything in Creator",
      "4K exports in supported browsers",
      "Advanced Scrutinize and timeline cuts",
      "Auto Typography Reel tools",
    ],
  },
  {
    id: "studio",
    name: "Studio",
    audience: "For agencies and small production teams",
    monthlyPrice: 7999,
    annualMonthlyPrice: 6399,
    annualTotal: 76788,
    credits: 1800,
    features: [
      "1,800 shared transcription credits",
      "Everything in Pro",
      "Up to 3 creator seats",
      "Shared brand styles and dictionaries",
      "Priority support and onboarding",
    ],
  },
];

export const PLAN_BY_ID = Object.fromEntries(PLANS.map((plan) => [plan.id, plan])) as Record<PlanId, Plan>;

export const CREDIT_DESCRIPTION = "1 credit = up to 1 minute of transcription. Each clip is rounded up to the next minute.";

export function isPlanId(value: string | null | undefined): value is PlanId {
  return value === "free" || value === "creator" || value === "pro" || value === "studio";
}
