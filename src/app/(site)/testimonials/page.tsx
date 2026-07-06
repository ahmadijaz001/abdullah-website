import { Quote } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { reviewSchema } from "@/lib/schema";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { StarRating } from "@/components/shared/star-rating";
import { TestimonialCarousel } from "@/components/shared/testimonial-carousel";
import { CtaBand } from "@/components/shared/cta-band";
import { getAllTestimonials } from "@/lib/cms";

export const metadata = buildMetadata({
  title: "Testimonials — What Our Students Say",
  description:
    "Read reviews from Alnahda Academy students and parents in the USA, UK, Canada, Australia, UAE and beyond. Real stories of progress in Quran, Tajweed, Hifz and Islamic studies.",
  path: "/testimonials",
  keywords: [
    "online Quran classes reviews",
    "best online Quran academy reviews",
    "Quran teacher reviews",
  ],
});

export const revalidate = 300;

export default async function TestimonialsPage() {
  const testimonials = await getAllTestimonials();
  return (
    <>
      <JsonLd
        data={reviewSchema(
          testimonials.map((t) => ({ author: t.name, body: t.body, rating: t.rating }))
        )}
      />

      <PageHero
        eyebrow="Testimonials"
        title="Trusted by families around the world"
        lead="From first letters to full Hifz, our students and their parents share what learning with Alnahda Academy has meant for them."
        breadcrumbs={[{ name: "Testimonials", path: "/testimonials" }]}
      />

      <Section>
        <TestimonialCarousel items={testimonials} />
      </Section>

      <section className="section bg-ivory">
        <div className="container">
          <h2 className="text-center font-display text-display-md text-ink">
            More words from our community
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={`${t.name}-${i}`} delay={(i % 3) * 0.07}>
                <figure className="flex h-full flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
                  <Quote className="h-6 w-6 text-gold" aria-hidden="true" />
                  <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/80">
                    &ldquo;{t.body}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 border-t border-border/60 pt-4">
                    <StarRating rating={t.rating} />
                    <p className="mt-2 font-display text-base font-semibold text-emerald">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t.role} · {t.location}
                      {t.course ? ` · ${t.course}` : ""}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-muted-foreground">
            {/* TODO(owner): replace with real, consented testimonials before launch. */}
            Testimonials shown are illustrative placeholders for setup.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
