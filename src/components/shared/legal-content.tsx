import { cn } from "@/lib/utils";

/**
 * Consistent typography for legal/prose pages, scoped via descendant selectors so
 * page authors can write plain semantic HTML.
 */
export function LegalContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-3xl text-[15px] leading-relaxed text-ink/80",
        "[&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink",
        "[&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-ink",
        "[&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6",
        "[&_a]:text-emerald [&_a]:underline [&_a]:underline-offset-2",
        className
      )}
    >
      {children}
    </div>
  );
}
