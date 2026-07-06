import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/ui/section";
import { LeadForm } from "@/components/forms/lead-form";
import { pricingPolicy } from "@/config/pricing";
import { getCourseOptionList } from "@/lib/cms";

export const metadata = buildMetadata({
  title: "Student Registration",
  description:
    "Register as a student at Alnahda Academy. Tell us about the learner, choose a course, and we'll set up your free trial classes and a teacher match. Quick, simple and free to start.",
  path: "/register",
  keywords: ["register for online Quran classes", "enroll Quran classes online", "Quran academy registration"],
});

const next = [
  "We confirm your details and learning goals",
  "We match you with a suitable certified teacher",
  `We schedule your ${pricingPolicy.freeTrialClasses} free trial classes`,
  "You choose a plan only if you'd like to continue",
];

export const revalidate = 300;

export default async function RegisterPage() {
  const courseOptions = await getCourseOptionList();
  return (
    <>
      <PageHero
        eyebrow="Registration"
        title="Register your student"
        lead="Complete the form below to begin. There's no payment to register — we'll set up your free trial classes and a teacher match first."
        breadcrumbs={[{ name: "Student Registration", path: "/register" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_460px]">
          <div className="max-w-md">
            <h2 className="font-display text-display-md text-ink">What happens next</h2>
            <ol className="mt-6 space-y-4">
              {next.map((item, i) => (
                <li key={item} className="flex gap-3 text-[16px] text-ink/80">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald/10 text-sm font-semibold text-emerald">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <div className="mt-8 rounded-2xl border border-emerald/15 bg-emerald/5 p-5">
              <p className="flex items-start gap-2.5 text-sm text-ink/80">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                Registering is free and carries no obligation. {pricingPolicy.guarantee}
              </p>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              {/* TODO(owner): if you need additional enrolment details (e.g. preferred days,
                  time zone, parent/guardian name), extend the Lead schema and this form. */}
              Need to add more fields (preferred days, time zone, guardian name)? Extend the lead
              schema in <code className="text-ink/70">/src/lib/lead-schema.ts</code>.
            </p>
          </div>

          <aside>
            <LeadForm
              source="registration"
              courseOptions={courseOptions}
              title="Registration details"
              subtitle="Tell us about the student and the course of interest."
            />
          </aside>
        </div>
      </Section>
    </>
  );
}
