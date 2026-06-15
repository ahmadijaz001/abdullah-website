"use client";

import * as React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import {
  plans,
  currencies,
  formatPrice,
  pricingPolicy,
  type CurrencyCode,
} from "@/config/pricing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function PricingTable() {
  const [currency, setCurrency] = React.useState<CurrencyCode>("USD");
  const codes = Object.keys(currencies) as CurrencyCode[];

  return (
    <div>
      {/* Currency switch */}
      <div className="flex flex-col items-center gap-3">
        <div
          className="inline-flex rounded-full border border-border bg-white p-1 shadow-soft"
          role="tablist"
          aria-label="Select currency"
        >
          {codes.map((code) => (
            <button
              key={code}
              role="tab"
              aria-selected={currency === code}
              onClick={() => setCurrency(code)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                currency === code
                  ? "bg-emerald text-ivory"
                  : "text-ink/70 hover:text-emerald"
              )}
            >
              {currencies[code].label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">{currencies[currency].regions}</p>
      </div>

      {/* Plans */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={cn(
              "relative flex flex-col rounded-2xl border bg-card p-6 shadow-soft",
              plan.highlight
                ? "border-gold ring-1 ring-gold/40 lg:scale-[1.02]"
                : "border-border/70"
            )}
          >
            {plan.badge && (
              <Badge
                variant={plan.highlight ? "gold" : "default"}
                className="absolute -top-3 left-6"
              >
                {plan.badge}
              </Badge>
            )}
            <h3 className="font-display text-xl font-semibold text-ink">{plan.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{plan.cadence}</p>

            <div className="mt-4">
              <span className="font-display text-4xl font-bold text-emerald">
                {formatPrice(plan.prices[currency], currency)}
              </span>
              <span className="text-sm text-muted-foreground"> /month</span>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm text-ink/80">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {plan.sessionsPerMonth} classes / month
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {plan.sessionLength} one-on-one sessions
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {pricingPolicy.freeTrialClasses} free trial classes
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                Certified male/female teachers
              </li>
            </ul>

            <p className="mt-4 flex-1 text-xs text-muted-foreground">{plan.popularFor}</p>

            <Button
              asChild
              variant={plan.highlight ? "gold" : "outline"}
              className="mt-5 w-full"
            >
              <Link href="/free-trial">Start free trial</Link>
            </Button>
          </div>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        {pricingPolicy.billing} · {pricingPolicy.familyDiscountPercent}% discount per additional
        family member.
      </p>
    </div>
  );
}
