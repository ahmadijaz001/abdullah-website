import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

/** Visual + structured-data breadcrumbs. Always include Home first. */
export function Breadcrumbs({
  items,
  className,
}: {
  items: { name: string; path: string }[];
  className?: string;
}) {
  const full = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(full)} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          {full.map((item, i) => {
            const last = i === full.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {last ? (
                  <span className="font-medium text-ink/80" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="hover:text-emerald">
                    {item.name}
                  </Link>
                )}
                {!last && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50" />}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
