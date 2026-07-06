import Link from "next/link";
import { Plus, Star } from "lucide-react";
import { createSupabaseAdmin, hasAdminEnv } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  let rows: any[] = [];
  let loadError: string | null = null;

  if (hasAdminEnv()) {
    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase
      .from("testimonials")
      .select("id,name,role,location,rating,course,status,sort_order,body")
      .order("sort_order", { ascending: true });
    if (error) loadError = `${error.message} — run supabase/cms-schema.sql, then node scripts/migrate-content.mjs.`;
    rows = data ?? [];
  } else {
    loadError = "Supabase is not configured.";
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-ink">Testimonials</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Shown in the homepage carousel and on /testimonials. Only publish consented, genuine reviews.
          </p>
        </div>
        <Button asChild variant="gold">
          <Link href="/admin/testimonials/new">
            <Plus className="h-4 w-4" /> New testimonial
          </Link>
        </Button>
      </div>

      {loadError && (
        <p className="mt-6 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{loadError}</p>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {rows.length === 0 && !loadError && (
          <p className="text-sm text-muted-foreground">
            No testimonials yet — run <code className="text-xs">node scripts/migrate-content.mjs</code> or add one.
          </p>
        )}
        {rows.map((t) => (
          <Link
            key={t.id}
            href={`/admin/testimonials/${t.id}`}
            className="rounded-xl border border-border/70 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-sm font-medium text-gold">
                <Star className="h-4 w-4 fill-gold" /> {t.rating}/5
              </span>
              <Badge variant={t.status === "published" ? "default" : "outline"}>{t.status}</Badge>
            </div>
            <p className="mt-3 line-clamp-3 text-sm text-ink/80">&ldquo;{t.body}&rdquo;</p>
            <p className="mt-3 text-sm font-semibold text-emerald">{t.name}</p>
            <p className="text-xs text-muted-foreground">
              {t.role} · {t.location}
              {t.course ? ` · ${t.course}` : ""}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
