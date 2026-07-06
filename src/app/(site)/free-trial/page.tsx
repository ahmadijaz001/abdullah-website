import { Check, CalendarCheck, UserCheck, GraduationCap } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/ui/section";
import { LeadForm } from "@/components/forms/lead-form";
import { TrustBadges } from "@/components/shared/trust-badges";
import { SectionDivider } from "@/components/brand/khatam";
import { pricingPolicy } from "@/config/pricing";
import { getCourseOptionList } from "@/lib/cms";

export const metadata = buildMetadata({
  title: "Book Your Free Trial — 3 Free Quran Classes",
  description:
    "Book 3 free one-on-one Quran trial classes with a certified Alnahda Academy teacher. No card required, no obligation. For kids, adults, sisters and reverts worldwide.",
  path: "/free-trial",
  keywords: [
    "free Quran trial class",
    "book free Quran class online",
    "free online Quran lesson",
    "trial Quran class",
  ],
});

const reasons = [
  "3 free one-on-one classes — no card required",
  "Meet a certified male or female teacher",
  "A level assessment and a personalised plan",
  "No obligation — continue only if you love it",
];

const steps = [
  { icon: CalendarCheck, title: "Submit the form", body: "Share your goals and preferred times. It takes two minutes." },
  { icon: UserCheck, title: "We match & schedule", body: "We pair you with the right teacher and confirm your slots, often within 24 hours." },
  { icon: GraduationCap, title: "Attend your free classes", body: "Experience Alnahda Academy first-hand, then choose a plan if it's right for you." },
];

export const revalidate = 300;

export default async function FreeTrialPage() {
  const courseOptions = await getCourseOptionList();
  return (
    <>
      <PageHero
        eyebrow="Free trial"
        title="Start with 3 free classes"
        lead="Experience a real one-on-one lesson with a certified teacher before you commit a single penny. This is the easiest way to see if Alnahda Academy is right for you or your child."
        breadcrumbs={[{ name: "Free Trial", path: "/free-trial" }]}
      >
        <TrustBadges variant="dark" className="mt-8 justify-start" />
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_440px]">
          {/* Left: reassurance + steps */}
          <div className="max-w-xl">
            <h2 className="font-display text-display-md text-ink">
              What your free trial includes
            </h2>
            <ul className="mt-6 space-y-3">
              {reasons.map((r) => (
                <li key={r} className="flex items-start gap-3 text-[16px] text-ink/80">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  {r}
                </li>
              ))}
            </ul>

            <SectionDivider className="my-10 justify-start" />

            <h3 className="font-display text-2xl font-semibold text-ink">How it works</h3>
            <ol className="mt-6 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-gradient font-display text-lg font-bold text-ink shadow-gold">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-semibold text-ink">{s.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-8 rounded-xl border border-emerald/15 bg-emerald/5 p-4 text-sm text-ink/80">
              {pricingPolicy.guarantee}
            </p>
          </div>

          {/* Right: full lead form */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <LeadForm
              source="free-trial"
              courseOptions={courseOptions}
              title="Book your free trial"
              subtitle="Tell us a little about yourself and we'll be in touch shortly."
            />
          </aside>
        </div>
      </Section>
    </>
  );
}
