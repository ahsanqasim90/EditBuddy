"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { CREDIT_DESCRIPTION, PLANS } from "@/lib/plans";

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-PK").format(value);
}

export function PricingSection({ signedIn }: { signedIn: boolean }) {
  const [annual, setAnnual] = useState(false);

  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-intro">
        <div>
          <p className="section-index">PRICING / 05</p>
          <h2>Made for creators.<br /><span>Priced for Pakistan.</span></h2>
        </div>
        <div className="pricing-lead">
          <p>Start free. Upgrade only when your monthly output grows. Prices are in PKR, with no card required for the free plan.</p>
          <div className="billing-toggle" role="group" aria-label="Billing period">
            <button className={!annual ? "active" : ""} onClick={() => setAnnual(false)} type="button">Monthly</button>
            <button className={annual ? "active" : ""} onClick={() => setAnnual(true)} type="button">Yearly <small>save 20%</small></button>
          </div>
        </div>
      </div>

      <div className="pricing-grid">
        {PLANS.map((plan) => {
          const price = annual ? plan.annualMonthlyPrice : plan.monthlyPrice;
          const accountUrl = signedIn ? `/account?plan=${plan.id}` : `/account?plan=${plan.id}`;
          return (
            <article className={`price-card${plan.recommended ? " recommended" : ""}`} key={plan.id}>
              {plan.recommended && <span className="popular-label">Most popular</span>}
              <div className="price-card-head">
                <div><p>{plan.name}</p><span>{plan.audience}</span></div>
                <span className="credit-pill">{plan.credits.toLocaleString("en-PK")} credits</span>
              </div>
              <div className="price-line">
                <strong><small>Rs.</small>{formatPrice(price)}</strong>
                <span>{price === 0 ? "forever" : "/ month"}</span>
              </div>
              {annual && plan.annualTotal > 0 && <p className="annual-note">Rs. {formatPrice(plan.annualTotal)} billed yearly</p>}
              <ul>
                {plan.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}
              </ul>
              <a className="plan-cta" href={accountUrl}>{plan.id === "free" ? "Start free" : `Choose ${plan.name}`}</a>
            </article>
          );
        })}
      </div>
      <p className="credit-explainer">{CREDIT_DESCRIPTION} Credits reset monthly and do not roll over during launch pricing.</p>
    </section>
  );
}
