"use client";

import { useState } from "react";
import { BillingToggle, PricingCard, type Billing } from "@ashutoshswamy/smoui";

/** Docs demo: one BillingToggle driving two PricingCards. */
export function PricingCardsDemo() {
  const [b, setB] = useState<Billing>("monthly");
  return (
    <div className="grid w-full justify-items-center gap-6">
      <BillingToggle value={b} onChange={setB} />
      <div className="flex w-full flex-wrap justify-center gap-4">
        <div className="w-[300px] max-w-full shrink-0"><PricingCard name="Starter" description="For side projects" monthly={12} yearly={9} billing={b} features={["3 projects", "Community support", "Basic analytics"]} cta="Start free" /></div>
        <div className="w-[300px] max-w-full shrink-0"><PricingCard featured palette={1} badge="Most popular" name="Studio" description="For growing teams" monthly={39} yearly={31} billing={b} features={["Unlimited projects", "Priority support", "Advanced analytics"]} cta="Choose Studio" /></div>
      </div>
    </div>
  );
}
