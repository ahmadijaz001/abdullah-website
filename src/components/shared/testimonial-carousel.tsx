"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials as staticTestimonials, type Testimonial } from "@/data/testimonials";
import { StarRating } from "@/components/shared/star-rating";
import { cn } from "@/lib/utils";

export function TestimonialCarousel({
  items = staticTestimonials,
}: {
  /** Testimonials to show (from the CMS); falls back to the static list. */
  items?: Testimonial[];
}) {
  const [index, setIndex] = React.useState(0);
  const count = items.length;

  const go = React.useCallback(
    (dir: number) => setIndex((i) => (i + dir + count) % count),
    [count]
  );

  // Auto-advance, paused on hover/focus and under reduced motion.
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = window.setInterval(() => go(1), 6000);
    return () => window.clearInterval(t);
  }, [paused, go]);

  const t = items[index];

  return (
    <div
      className="relative mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="rounded-3xl border border-border/70 bg-card p-8 shadow-soft sm:p-10">
        <Quote className="h-8 w-8 text-gold" aria-hidden="true" />
        <blockquote className="mt-4 text-pretty text-lg leading-relaxed text-ink sm:text-xl">
          &ldquo;{t.body}&rdquo;
        </blockquote>
        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-emerald">{t.name}</p>
            <p className="text-sm text-muted-foreground">
              {t.role} · {t.location}
            </p>
          </div>
          <div className="text-right">
            <StarRating rating={t.rating} className="justify-end" />
            {t.course && (
              <p className="mt-1 text-xs text-muted-foreground">{t.course}</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald/30 text-emerald transition hover:bg-emerald hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "h-2 rounded-full transition-all",
                i === index ? "w-6 bg-gold" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald/30 text-emerald transition hover:bg-emerald hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
