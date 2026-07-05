import Image from "next/image";
import { Heart, Target, ShieldCheck, Sparkles } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { SectionDivider } from "@/components/brand/khatam";
import { CtaBand } from "@/components/shared/cta-band";
import { counters } from "@/config/counters";

export const metadata = buildMetadata({
  title: "About Us — A Premium Online Islamic Academy",
  description:
    "Alnahda Academy is a premium online Islamic academy on a mission to make authentic, high-quality Quran and Islamic education accessible to every Muslim family worldwide.",
  path: "/about",
  keywords: ["online Quran academy", "best online Quran academy", "about Alnahda Academy"],
});

const values = [
  { icon: ShieldCheck, title: "Authenticity", body: "We teach from reliable scholarship with qualified, vetted teachers. Trust is everything." },
  { icon: Heart, title: "Compassion", body: "Patient, encouraging teaching for every age — a judgment-free space to learn and grow." },
  { icon: Sparkles, title: "Excellence", body: "A premium experience: thoughtful curricula, careful teacher matching and real accountability." },
  { icon: Target, title: "Results", body: "Personalised, one-on-one learning with progress reports so growth is visible and real." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Authentic Islamic education, beautifully delivered"
        lead="Alnahda Academy exists to make world-class Quran and Islamic learning accessible to every family — wherever they are, whatever their starting point."
        breadcrumbs={[{ name: "About", path: "/about" }]}
      />

      {/* Mission */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="max-w-xl">
            <p className="eyebrow mb-3">Our mission</p>
            <h2 className="font-display text-display-md text-ink">
              Connecting hearts to the Quran, one student at a time
            </h2>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-ink/80">
              <p>
                Too many Muslims around the world struggle to find qualified, trustworthy teachers
                nearby — or the time to travel to them. Alnahda Academy was built to remove those barriers
                entirely, bringing certified teachers directly into your home through focused,
                one-on-one online classes.
              </p>
              <p>
                We pair the warmth and rigour of traditional Islamic learning with a premium, modern
                experience: careful teacher matching, structured curricula, flexible scheduling
                across time zones, and honest progress reports. Whether you&apos;re a parent, a busy
                professional, a sister seeking a female teacher, or a new Muslim taking your first
                steps — there is a place for you here, in shaa Allah.
              </p>
            </div>
            <p className="mt-6 font-arabic text-2xl text-emerald" dir="rtl" lang="ar">
              وَقُل رَّبِّ زِدْنِي عِلْمًا
            </p>
            <p className="text-sm italic text-muted-foreground">
              &ldquo;And say: My Lord, increase me in knowledge.&rdquo; (Quran 20:114)
            </p>
          </div>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
              <Image
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=70"
                alt="A calm study space with books, symbolising learning"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Stats */}
      <section className="bg-navy py-14 text-ivory">
        <div className="container grid grid-cols-2 gap-6 md:grid-cols-4">
          {counters.map((c) => (
            <div key={c.label} className="text-center">
              <p className="font-display text-4xl font-semibold text-gold md:text-5xl">
                <Counter value={c.value} prefix={c.prefix} suffix={c.suffix} />
              </p>
              <p className="mt-1 text-sm text-ivory/70">{c.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <Section>
        <SectionHeading
          eyebrow="What we stand for"
          title="Values that shape every class"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={(i % 4) * 0.07}>
              <div className="h-full rounded-2xl border border-border/70 bg-card p-6 text-center shadow-soft">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald/10">
                  <v.icon className="h-6 w-6 text-emerald" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <SectionDivider className="mt-16" />
        <p className="mx-auto mt-6 max-w-xl text-center text-xs text-muted-foreground">
          {/* TODO(owner): add your founding story, registration details and any accreditations. */}
          Founding story and accreditation details to be added by the academy owner.
        </p>
      </Section>

      <CtaBand />
    </>
  );
}
