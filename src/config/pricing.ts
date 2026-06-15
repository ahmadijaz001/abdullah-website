/**
 * Pricing configuration.
 * ───────────────────────────────────────────────────────────────────────────
 * IMPORTANT (owner): These figures are RESEARCHED STARTING POINTS for 2026,
 * positioned at the upper-middle of the market band ($30–$60/mo for regular
 * 1-on-1 classes; Hifz/intensive higher). Validate against your own costs and
 * margins before launch. Change numbers here only — no code edits needed.
 *
 * Model: 30-min one-on-one sessions, billed monthly in advance,
 *        3 free trial classes, 10% discount per additional family member.
 */

export type CurrencyCode = "USD" | "GBP" | "AED";

export const currencies: Record<
  CurrencyCode,
  { symbol: string; label: string; regions: string }
> = {
  USD: { symbol: "$", label: "USD", regions: "USA · Canada · Australia · Europe" },
  GBP: { symbol: "£", label: "GBP", regions: "United Kingdom" },
  AED: { symbol: "AED ", label: "AED", regions: "UAE · Saudi · Qatar · Kuwait (GCC)" },
};

export type Plan = {
  id: string;
  name: string;
  cadence: string;
  sessionsPerMonth: number;
  sessionLength: string;
  prices: Record<CurrencyCode, number>;
  highlight?: boolean;
  badge?: string;
  popularFor: string;
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    cadence: "2 days / week",
    sessionsPerMonth: 8,
    sessionLength: "30 min",
    prices: { USD: 40, GBP: 32, AED: 150 },
    popularFor: "Trying a steady routine without overcommitting.",
  },
  {
    id: "standard",
    name: "Standard",
    cadence: "3 days / week",
    sessionsPerMonth: 12,
    sessionLength: "30 min",
    prices: { USD: 55, GBP: 45, AED: 200 },
    highlight: true,
    badge: "Most Popular",
    popularFor: "The balanced choice for steady, visible progress.",
  },
  {
    id: "plus",
    name: "Plus",
    cadence: "4 days / week",
    sessionsPerMonth: 16,
    sessionLength: "30 min",
    prices: { USD: 70, GBP: 58, AED: 260 },
    popularFor: "Faster momentum for motivated learners.",
  },
  {
    id: "intensive",
    name: "Intensive",
    cadence: "5 days / week",
    sessionsPerMonth: 20,
    sessionLength: "30 min",
    prices: { USD: 85, GBP: 70, AED: 320 },
    popularFor: "Serious goals on a tight timeline.",
  },
  {
    id: "hifz",
    name: "Hifz Program",
    cadence: "5 days / week",
    sessionsPerMonth: 20,
    sessionLength: "45–60 min",
    prices: { USD: 120, GBP: 95, AED: 450 },
    badge: "Memorization",
    popularFor: "Structured, supervised Quran memorization.",
  },
];

export const pricingPolicy = {
  freeTrialClasses: 3,
  familyDiscountPercent: 10,
  billing: "Billed monthly in advance. Cancel anytime.",
  guarantee: "If your free trial classes aren't the right fit, you pay nothing.",
} as const;

/** Format a price for display, e.g. formatPrice(55, "USD") -> "$55". */
export function formatPrice(amount: number, currency: CurrencyCode): string {
  const { symbol } = currencies[currency];
  return `${symbol}${amount}`;
}
