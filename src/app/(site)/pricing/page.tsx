import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/ui/section";
import { PricingTable } from "@/components/pricing/pricing-table";
import { FAQ } from "@/components/shared/faq";
import { CtaBand } from "@/components/shared/cta-band";
import { Button } from "@/components/ui/button";
import { pricingPolicy } from "@/config/pricing";

export const metadata = buildMetadata({
  title: "Pricing — Affordable Online Quran Classes",
  description:
    "Simple, transparent monthly pricing for one-on-one online Quran and Islamic classes. Plans from $40/month, 10% family discount, and 3 free trial classes. USD, GBP & AED.",
  path: "/pricing",
  keywords: [
    "affordable online Quran classes",
    "online Quran classes price",
    "Quran tutor cost",
    "online Quran academy fees",
  ],
});

const pricingFaqs = [
  {
    q: "How does billing work?",
    a: `${pricingPolicy.billing} You pay monthly in advance for your chosen number of weekly classes, and you can change or cancel your plan at any time.`,
  },
  {
    q: "Are the trial classes really free?",
    a: `Yes. Every new student gets ${pricingPolicy.freeTrialClasses} free trial classes with no card required. ${pricingPolicy.guarantee}`,
  },
  {
    q: "How does the family discount work?",
    a: `We apply a ${pricingPolicy.familyDiscountPercent}% discount for each additional family member after the first enrolment, so the more of your household learns, the more you save.`,
  },
  {
    q: "Which currencies can I pay in?",
    a: "We show pricing in USD (for the US, Canada, Australia and Europe), GBP (UK) and AED (GCC). Use the switcher above to see your region's rates.",
  },
  {
    q: "Can I change my plan later?",
    a: "Absolutely. Many students start with fewer classes and increase as they build momentum. Just let your coordinator know and we'll adjust your next cycle.",
  },
  {
    q: "Are these prices final?",
    a: "These are researched starting points positioned at the upper-middle of the market. The academy confirms your exact plan and any applicable discounts before enrolment.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Premium teaching at a fair monthly price"
        lead="One-on-one classes with certified teachers, billed monthly. No hidden fees, no long contracts — and always 3 free trial classes to start."
        breadcrumbs={[{ name: "Pricing", path: "/pricing" }]}
      />

      <Section>
        <PricingTable />
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-muted-foreground">
          Note: Prices are starting points the owner should validate before launch. The Hifz
          program uses longer 45–60 minute sessions. Custom and corporate plans are available on
          request.
        </p>
      </Section>

      <section className="section bg-ivory">
        <div className="container max-w-3xl">
          <h2 className="text-center font-display text-display-md text-ink">
            Pricing questions
          </h2>
          <FAQ items={pricingFaqs} className="mt-8" />
          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/contact">Still have a question? Contact us</Link>
            </Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
