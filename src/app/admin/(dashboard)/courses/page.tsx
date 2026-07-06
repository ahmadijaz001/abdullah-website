import Link from "next/link";
import { Plus } from "lucide-react";
import { createSupabaseAdmin, hasAdminEnv } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminCoursesPage() {
  let rows: any[] = [];
  let loadError: string | null = null;

  if (hasAdminEnv()) {
    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase
      .from("courses")
      .select("id,slug,name,category,level,status,featured,sort_order,updated_at")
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
          <h1 className="font-display text-3xl text-ink">Courses</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {rows.length} courses. Drafts are hidden from the public site.
          </p>
        </div>
        <Button asChild variant="gold">
          <Link href="/admin/courses/new">
            <Plus className="h-4 w-4" /> New course
          </Link>
        </Button>
      </div>

      {loadError && (
        <p className="mt-6 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{loadError}</p>
      )}

      <div className="mt-6 overflow-x-auto rounded-xl border border-border/70 bg-white shadow-soft">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Level</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Updated</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && !loadError && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No courses in the database yet — run{" "}
                  <code className="text-xs">node scripts/migrate-content.mjs</code> to import the
                  existing 18 courses.
                </td>
              </tr>
            )}
            {rows.map((c) => (
              <tr key={c.id} className="border-b border-border/40 transition hover:bg-ivory/60 last:border-0">
                <td className="px-4 py-3 text-muted-foreground">{c.sort_order}</td>
                <td className="px-4 py-3">
                  <Link href={`/admin/courses/${c.id}`} className="font-medium text-emerald hover:underline">
                    {c.name}
                  </Link>
                  {c.featured && <Badge variant="gold" className="ml-2">Featured</Badge>}
                  <span className="block text-xs text-muted-foreground">/courses/{c.slug}</span>
                </td>
                <td className="px-4 py-3">{c.category}</td>
                <td className="px-4 py-3">{c.level}</td>
                <td className="px-4 py-3">
                  <Badge variant={c.status === "published" ? "default" : "outline"}>{c.status}</Badge>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {new Date(c.updated_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
