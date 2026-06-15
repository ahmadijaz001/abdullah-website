import { Khatam } from "@/components/brand/khatam";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

/** Consistent emerald page header used across inner pages. */
export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  breadcrumbs?: { name: string; path: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-emerald-gradient">
      <Khatam opacity={0.14} scale={90} />
      <div className="container relative py-14 md:py-20">
        {breadcrumbs && (
          <div className="mb-6 [&_*]:text-ivory/70 [&_a:hover]:text-gold [&_[aria-current]]:text-ivory">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}
        {eyebrow && (
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            <span className="h-px w-6 bg-gold" />
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 max-w-3xl font-display text-display-lg text-ivory">{title}</h1>
        {lead && (
          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-ivory/85">
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
