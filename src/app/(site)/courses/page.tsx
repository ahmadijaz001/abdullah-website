import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { CourseCard } from "@/components/shared/course-card";
import { CtaBand } from "@/components/shared/cta-band";
import { courseCategories } from "@/data/courses";
import { getAllCourses } from "@/lib/cms";

export const metadata = buildMetadata({
  title: "Online Quran & Islamic Courses",
  description:
    "Explore 18 online courses at Alnahda Academy — Noorani Qaida, Quran reading, Tajweed, Hifz, Arabic, Tafseer, Islamic studies and more. One-on-one, certified teachers. 3 free trials.",
  path: "/courses",
  keywords: [
    "online Quran courses",
    "Quran classes online",
    "Islamic studies online",
    "online Arabic classes",
    "Hifz course online",
    "Tajweed classes online",
  ],
});

export const revalidate = 300;

export default async function CoursesIndexPage() {
  const courses = await getAllCourses();
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="One academy, every step of your journey"
        lead="18 carefully designed courses — from your first Arabic letters to Ijazah-level mastery. Each is taught one-on-one and tailored to your age, level and goals."
        breadcrumbs={[{ name: "Courses", path: "/courses" }]}
      />

      {courseCategories.map((category) => {
        const list = courses.filter((c) => c.category === category);
        if (!list.length) return null;
        return (
          <Section key={category}>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="font-display text-display-md text-ink">{category}</h2>
              <span className="text-sm text-muted-foreground">{list.length} courses</span>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((course, i) => (
                <Reveal key={course.slug} delay={(i % 3) * 0.07}>
                  <CourseCard course={course} />
                </Reveal>
              ))}
            </div>
          </Section>
        );
      })}

      <CtaBand
        title="Not sure which course is right?"
        subtitle="Book a free trial and let a certified teacher assess your level and recommend the perfect starting point — at no cost."
      />
    </>
  );
}
