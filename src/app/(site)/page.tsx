import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MessageCircle,
  CalendarCheck,
  UserCheck,
  GraduationCap,
  BadgeCheck,
  Users,
  Globe2,
  Clock,
  LineChart,
  PlayCircle,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { Khatam, SectionDivider } from "@/components/brand/khatam";
import { LeadForm } from "@/components/forms/lead-form";
import { CourseCard } from "@/components/shared/course-card";
import { TeacherCard } from "@/components/shared/teacher-card";
import { TestimonialCarousel } from "@/components/shared/testimonial-carousel";
import { TrustBadges } from "@/components/shared/trust-badges";
import { CtaBand } from "@/components/shared/cta-band";
import { getFeaturedCourseList, getFeaturedTeacherList, getAllTestimonials } from "@/lib/cms";
import { getContactSettings } from "@/lib/site-settings";
import { buildWhatsappLink } from "@/lib/whatsapp";
import { videoTestimonial } from "@/data/testimonials";
import { counters } from "@/config/counters";
import { plans, formatPrice, pricingPolicy } from "@/config/pricing";

export const metadata = buildMetadata({
  title: "Alnahda Academy",
  description:
    "Learn Quran online with expert, certified teachers worldwide. One-on-one Quran, Tajweed, Hifz and Islamic studies for kids, adults, sisters and reverts. Book 3 free trial classes.",
  path: "/",
  keywords: [
    "online Quran classes",
    "learn Quran online",
    "online Quran academy",
    "Quran classes for kids",
    "one-on-one Quran classes",
    "certified Quran teachers online",
  ],
});

const steps = [
  {
    icon: CalendarCheck,
    title: "Book your free trial",
    body: "Tell us your goals and pick a time. Setup takes two minutes — no payment, no card.",
  },
  {
    icon: UserCheck,
    title: "Meet your teacher",
    body: "Get matched with a certified male or female teacher and have your first one-on-one class.",
  },
  {
    icon: GraduationCap,
    title: "Start learning",
    body: "Continue with a plan that fits your schedule and watch your progress, week after week.",
  },
];

const why = [
  { icon: BadgeCheck, title: "Certified teachers", body: "Qualified, vetted instructors — many with Ijazah and connected chains of transmission." },
  { icon: Users, title: "Truly one-on-one", body: "Every class is private, built entirely around your level, pace and goals." },
  { icon: Globe2, title: "Flexible time zones", body: "Schedule classes that fit your day, wherever you are in the world." },
  { icon: UserCheck, title: "Male & female teachers", body: "Request a teacher you're comfortable with — for yourself, your daughters or your sons." },
  { icon: LineChart, title: "Progress reports", body: "Regular updates so you always know exactly how you or your child is advancing." },
  { icon: Clock, title: "Learn from home", body: "All you need is a device and internet. Safe, convenient and effective." },
];

// Content comes from the CMS (Supabase) with ISR; admin saves also
// revalidate the page immediately.
export const revalidate = 300;

export default async function HomePage() {
  const [featuredCourses, featuredTeachers, testimonials, contact] = await Promise.all([
    getFeaturedCourseList(6),
    getFeaturedTeacherList(4),
    getAllTestimonials(),
    getContactSettings(),
  ]);
  const standard = plans.find((p) => p.id === "standard")!;

  return (
    <>
      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-emerald-gradient">
        <Khatam opacity={0.16} scale={92} animated />
        <div className="container relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {pricingPolicy.freeTrialClasses} free trial classes · No card required
            </p>
            <h1 className="mt-5 font-display text-display-xl text-ivory">
              Learn Quran Online With Expert Teachers Worldwide
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ivory/85">
              One-on-one Quran classes for kids &amp; adults from the comfort of your home —
              with certified male and female teachers, in shaa Allah.
            </p>
            <p className="mt-3 font-arabic text-2xl text-gold" dir="rtl" lang="ar">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="gold" size="lg">
                <Link href="/free-trial">Book Free Trial</Link>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={buildWhatsappLink(contact.whatsappNumber, contact.whatsappDefaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
              </Button>
            </div>
            <TrustBadges variant="dark" className="mt-8 justify-start" />
          </div>

          {/* Inline short lead form */}
          <div className="lg:pl-6">
            <LeadForm
              source="hero"
              variant="compact"
              title="Claim your free trial"
              subtitle="Fill in your details and we'll arrange your first class."
              className="mx-auto max-w-md lg:ml-auto"
            />
          </div>
        </div>
      </section>

      {/* ── 2. TRUST BAR (counters) ─────────────────────────────────────── */}
      <section className="border-b border-border/60 bg-white">
        <div className="container grid grid-cols-2 gap-6 py-10 md:grid-cols-4 md:py-12">
          {counters.map((c) => (
            <div key={c.label} className="text-center">
              <p className="font-display text-4xl font-semibold text-emerald md:text-5xl">
                <Counter value={c.value} prefix={c.prefix} suffix={c.suffix} />
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{c.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. HOW IT WORKS ─────────────────────────────────────────────── */}
      <Section>
        <SectionHeading
          eyebrow="How it works"
          title="Start learning in three simple steps"
          lead="Getting started is quick and completely risk-free."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className="relative h-full rounded-2xl border border-border/70 bg-card p-7 shadow-soft">
                <span className="absolute -top-4 left-7 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-gradient font-display text-lg font-bold text-ink shadow-gold">
                  {i + 1}
                </span>
                <s.icon className="mt-3 h-8 w-8 text-emerald" />
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <div className="container"><SectionDivider /></div>

      {/* ── 4. FEATURED COURSES ─────────────────────────────────────────── */}
      <Section>
        <SectionHeading
          eyebrow="Our courses"
          title="Find the right course for your journey"
          lead="From your very first letters to Ijazah-level mastery — for every age and goal."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course, i) => (
            <Reveal key={course.slug} delay={(i % 3) * 0.08}>
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/courses">
              View all 18 courses <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* ── 5. WHY Alnahda Academy ────────────────────────────────────────────── */}
      <section className="section bg-ivory">
        <div className="container">
          <SectionHeading
            eyebrow="Why Alnahda Academy"
            title="A premium learning experience you can trust"
            lead="Everything is designed around your progress, your comfort and your peace of mind."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {why.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <div className="flex h-full gap-4 rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald/10">
                    <f.icon className="h-5.5 w-5.5 text-emerald" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. TEACHERS PREVIEW ─────────────────────────────────────────── */}
      <Section>
        <SectionHeading
          eyebrow="Our teachers"
          title="Learn from certified, caring instructors"
          lead="Qualified male and female teachers from around the world, matched to you."
        />
        <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {featuredTeachers.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 4) * 0.07}>
              <TeacherCard teacher={t} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/teachers">
              Meet all teachers <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* ── 7. TESTIMONIALS ─────────────────────────────────────────────── */}
      <section className="section bg-ivory">
        <div className="container">
          <SectionHeading
            eyebrow="Testimonials"
            title="Loved by families in 30+ countries"
            lead="Real stories from students and parents around the world."
          />
          <div className="mt-12">
            <TestimonialCarousel items={testimonials} />
          </div>

          {/* Video testimonial block */}
          {videoTestimonial.enabled && (
            <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl border border-border/70 shadow-soft">
              <div className="relative aspect-video">
                {videoTestimonial.youtubeId ? (
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${videoTestimonial.youtubeId}`}
                    title="Alnahda Academy student testimonial"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <Image
                      src={videoTestimonial.poster}
                      alt="Families learning with Alnahda Academy"
                      fill
                      sizes="(max-width: 768px) 100vw, 768px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/45 text-center text-ivory">
                      <PlayCircle className="h-14 w-14 text-gold" />
                      <p className="mt-3 max-w-xs px-4 text-sm">
                        {videoTestimonial.quote}
                      </p>
                      <span className="mt-1 text-xs text-ivory/70">
                        {/* TODO(owner): add a real testimonial video ID in /data/testimonials.ts */}
                        Video coming soon
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 8. PRICING TEASER ───────────────────────────────────────────── */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-center text-ivory md:px-12 md:py-16">
          <Khatam opacity={0.1} scale={88} />
          <div className="relative">
            <p className="eyebrow mx-auto justify-center text-gold before:bg-gold">Simple pricing</p>
            <h2 className="mt-3 text-display-md text-ivory">
              Premium teaching, fair monthly plans
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-ivory/80">
              Plans from{" "}
              <span className="font-semibold text-gold">
                {formatPrice(plans[0].prices.USD, "USD")}/month
              </span>
              . The popular {standard.name} plan is {formatPrice(standard.prices.USD, "USD")}/mo for{" "}
              {standard.sessionsPerMonth} classes. {pricingPolicy.familyDiscountPercent}% family discount,
              and {pricingPolicy.freeTrialClasses} free trial classes for everyone.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild variant="gold" size="lg">
                <Link href="/pricing">See full pricing</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/free-trial">Start free trial</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-ivory/60">
              Prices shown are starting points the academy will confirm before enrolment.
            </p>
          </div>
        </div>
      </Section>

      {/* ── 9. FINAL CTA BAND ───────────────────────────────────────────── */}
      <CtaBand />
    </>
  );
}
