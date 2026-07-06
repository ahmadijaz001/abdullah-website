import Link from "next/link";
import { Plus } from "lucide-react";
import { createSupabaseAdmin, hasAdminEnv } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminTeachersPage() {
  let rows: any[] = [];
  let loadError: string | null = null;

  if (hasAdminEnv()) {
    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase
      .from("teachers")
      .select("id,slug,name,title,country,gender,status,featured,sort_order")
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
          <h1 className="font-display text-3xl text-ink">Teachers</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Profiles shown on /teachers and the homepage. Drafts stay hidden.
          </p>
        </div>
        <Button asChild variant="gold">
          <Link href="/admin/teachers/new">
            <Plus className="h-4 w-4" /> New teacher
          </Link>
        </Button>
      </div>

      {loadError && (
        <p className="mt-6 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{loadError}</p>
      )}

      <div className="mt-6 overflow-x-auto rounded-xl border border-border/70 bg-white shadow-soft">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Country</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && !loadError && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                  No teachers yet — run <code className="text-xs">node scripts/migrate-content.mjs</code> or add one.
                </td>
              </tr>
            )}
            {rows.map((t) => (
              <tr key={t.id} className="border-b border-border/40 transition hover:bg-ivory/60 last:border-0">
                <td className="px-4 py-3 text-muted-foreground">{t.sort_order}</td>
                <td className="px-4 py-3">
                  <Link href={`/admin/teachers/${t.id}`} className="font-medium text-emerald hover:underline">
                    {t.name}
                  </Link>
                  {t.featured && <Badge variant="gold" className="ml-2">Featured</Badge>}
                </td>
                <td className="px-4 py-3">{t.title}</td>
                <td className="px-4 py-3">{t.country}</td>
                <td className="px-4 py-3">
                  <Badge variant={t.status === "published" ? "default" : "outline"}>{t.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
