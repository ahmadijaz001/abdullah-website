import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { TeacherCard } from "@/components/shared/teacher-card";
import { LeadForm } from "@/components/forms/lead-form";
import { CtaBand } from "@/components/shared/cta-band";
import { getAllTeachers, getCourseOptionList } from "@/lib/cms";

export const metadata = buildMetadata({
  title: "Our Teachers — Certified Quran & Islamic Studies Instructors",
  description:
    "Meet Alnahda Academy's certified Quran and Islamic studies teachers — qualified male and female instructors, many with Ijazah, teaching one-on-one to students worldwide.",
  path: "/teachers",
  keywords: [
    "certified Quran teachers online",
    "online Quran teacher",
    "female Quran teacher online",
    "qualified Quran tutor",
  ],
});

const promises = [
  "Rigorously vetted for qualifications and character",
  "Both male and female teachers available on request",
  "Experienced with kids, adults, sisters and reverts",
  "Many hold Ijazah with connected chains of transmission",
];

export const revalidate = 300;

export default async function TeachersPage() {
  const [teachers, courseOptions] = await Promise.all([getAllTeachers(), getCourseOptionList()]);
  return (
    <>
      <PageHero
        eyebrow="Our teachers"
        title="Certified teachers who genuinely care"
        lead="Every teacher is qualified, vetted and chosen for both knowledge and character. Tell us your preferences and we'll match you with the right instructor."
        breadcrumbs={[{ name: "Teachers", path: "/teachers" }]}
      />

      <Section>
        <div className="mx-auto mb-12 grid max-w-3xl gap-3 sm:grid-cols-2">
          {promises.map((p) => (
            <div key={p} className="flex items-start gap-2.5 text-[15px] text-ink/80">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              {p}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {teachers.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 4) * 0.07}>
              <TeacherCard teacher={t} />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          {/* TODO(owner): add your full, verified teaching team with real photos and credentials. */}
          Showing a sample of our team. We&apos;re continually growing our faculty of certified teachers.
        </p>
      </Section>

      <section className="section bg-ivory">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Request a teacher"
              title="Tell us what you're looking for"
              lead="Prefer a female teacher for your daughter? Need someone experienced with reverts or young children? Let us know and we'll find your match."
            />
          </div>
          <LeadForm
            source="teachers"
            courseOptions={courseOptions}
            title="Find my teacher"
            subtitle="Share your preferences and we'll match you for your free trial."
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
