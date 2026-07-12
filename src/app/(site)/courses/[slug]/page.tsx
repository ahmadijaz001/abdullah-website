import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Check, Target, Users, Clock, BarChart3, ArrowRight, MessageCircle } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { courseSchema, faqSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Khatam, SectionDivider } from "@/components/brand/khatam";
import { Section, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { FAQ } from "@/components/shared/faq";
import { LeadForm } from "@/components/forms/lead-form";
import { CourseCard } from "@/components/shared/course-card";
import { CourseCover } from "@/components/shared/course-cover";
import { CtaBand } from "@/components/shared/cta-band";
import { getCourseBySlug, getCourseSlugList, getCourseOptionList } from "@/lib/cms";
import { getContactSettings } from "@/lib/site-settings";
import { buildWhatsappLink } from "@/lib/whatsapp";
import { plans, formatPrice, pricingPolicy } from "@/config/pricing";

export const revalidate = 300;
// New CMS-created courses render on demand even if they weren't prebuilt.
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getCourseSlugList()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) return buildMetadata({ title: "Course not found", description: "" });
  return buildMetadata({
    title: course.seoTitle.replace(" | Alnahda Academy", ""),
    description: course.metaDescription,
    path: `/courses/${course.slug}`,
    keywords: course.keywords,
    // OG image falls back to the site-wide branded opengraph-image.
  });
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  const plan = plans.find((p) => p.id === course.pricePlanId)!;
  const [relatedCourses, courseOptions, contact] = await Promise.all([
    Promise.all(course.related.map((slug) => getCourseBySlug(slug))),
    getCourseOptionList(),
    getContactSettings(),
  ]);
  const related = relatedCourses.filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <>
      <JsonLd
        data={[
          courseSchema({
            name: course.name,
            description: course.metaDescription,
            slug: course.slug,
          }),
          faqSchema(course.faqs),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-emerald-gradient">
        <Khatam opacity={0.14} scale={90} />
        <div className="container relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-2">
          <div>
            <div className="mb-5 [&_*]:text-ivory/70 [&_a:hover]:text-gold [&_[aria-current]]:text-ivory">
              <Breadcrumbs
                items={[
                  { name: "Courses", path: "/courses" },
                  { name: course.name, path: `/courses/${course.slug}` },
                ]}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="gold">{course.category}</Badge>
              <Badge variant="navy">{course.level}</Badge>
            </div>
            <h1 className="mt-4 font-display text-display-lg text-ivory">{course.name}</h1>
            <p className="mt-3 max-w-xl text-pretty text-lg text-ivory/85">{course.tagline}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="gold" size="lg">
                <Link href="#trial">Book Free Trial</Link>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={buildWhatsappLink(
                    contact.whatsappNumber,
                    `Assalamu Alaikum, I'm interested in the ${course.name} course at Alnahda Academy.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" /> Ask a question
                </a>
              </Button>
            </div>
          </div>
          <div className="relative aspect-[16/11] overflow-hidden rounded-3xl shadow-lift ring-1 ring-gold/20">
            {course.image ? (
              <Image
                src={course.image}
                alt={course.imageAlt || `${course.name} course`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <CourseCover
                slug={course.slug}
                name={course.name}
                category={course.category}
                large
              />
            )}
          </div>
        </div>
      </section>

      {/* Quick facts bar */}
      <section className="border-b border-border/60 bg-white">
        <div className="container grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
          {[
            { icon: BarChart3, label: "Level", value: course.level },
            { icon: Clock, label: "Typical duration", value: course.duration },
            { icon: Users, label: "Format", value: "One-on-one, live" },
            {
              icon: Target,
              label: "From",
              value: `${formatPrice(plan.prices.USD, "USD")}/mo`,
            },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-3">
              <f.icon className="h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-xs text-muted-foreground">{f.label}</p>
                <p className="text-sm font-semibold text-ink">{f.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main content + sticky form */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
          <div className="max-w-2xl">
            {/* Overview */}
            <h2 className="font-display text-display-md text-ink">Overview</h2>
            <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ink/80">
              {course.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Who it's for */}
            <h2 className="mt-12 font-display text-display-md text-ink">Who it&apos;s for</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {course.whoFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-ink/80">
                  <Users className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald" />
                  {item}
                </li>
              ))}
            </ul>

            {/* Benefits */}
            <h2 className="mt-12 font-display text-display-md text-ink">What makes it different</h2>
            <ul className="mt-4 grid gap-3">
              {course.benefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-ink/80">
                  <Check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>

            {/* Outcomes */}
            <h2 className="mt-12 font-display text-display-md text-ink">
              What you&apos;ll achieve
            </h2>
            <div className="mt-4 rounded-2xl border border-emerald/15 bg-emerald/5 p-6">
              <ul className="grid gap-3">
                {course.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] text-ink/85">
                    <Target className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing reference + internal links */}
            <div className="mt-12 rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
              <h3 className="font-display text-xl font-semibold text-ink">Pricing</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">
                This course starts from{" "}
                <span className="font-semibold text-emerald">
                  {formatPrice(plan.prices.USD, "USD")}/month
                </span>{" "}
                ({plan.name} — {plan.cadence}, {plan.sessionsPerMonth} sessions). A{" "}
                {pricingPolicy.familyDiscountPercent}% family discount applies for additional members,
                and everyone starts with {pricingPolicy.freeTrialClasses} free trial classes.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild variant="outline" size="sm">
                  <Link href="/pricing">See all plans</Link>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/free-trial">
                    Book free trial <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* FAQ */}
            <h2 className="mt-12 font-display text-display-md text-ink">
              Frequently asked questions
            </h2>
            <FAQ items={course.faqs} className="mt-4" />
          </div>

          {/* Sticky lead form */}
          <aside className="lg:sticky lg:top-24 lg:self-start" id="trial">
            <LeadForm
              source={`course:${course.slug}`}
              defaultCourse={course.name}
              courseOptions={courseOptions}
              title={`Try ${course.shortName} free`}
              subtitle={`${pricingPolicy.freeTrialClasses} free trial classes · no card required`}
            />
          </aside>
        </div>
      </Section>

      {/* Related courses */}
      {related.length > 0 && (
        <section className="section bg-ivory">
          <div className="container">
            <SectionDivider className="mb-10" />
            <SectionHeading
              eyebrow="Continue exploring"
              title="Related courses"
              lead="Students who took this course often pair it with these."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <CourseCard key={c.slug} course={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
