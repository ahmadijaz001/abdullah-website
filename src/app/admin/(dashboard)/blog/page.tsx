import Link from "next/link";
import { Plus, FolderOpen } from "lucide-react";
import { createSupabaseAdmin, hasAdminEnv } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  let rows: any[] = [];
  let loadError: string | null = null;

  if (hasAdminEnv()) {
    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase
      .from("blog_posts")
      .select("id,slug,title,category_slug,author,date_published,status")
      .order("date_published", { ascending: false });
    if (error) loadError = `${error.message} — run supabase/cms-schema.sql, then node scripts/migrate-content.mjs.`;
    rows = data ?? [];
  } else {
    loadError = "Supabase is not configured.";
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-ink">Blog</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {rows.length} articles. Drafts are hidden from the public site.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href="/admin/blog/categories">
              <FolderOpen className="h-4 w-4" /> Categories
            </Link>
          </Button>
          <Button asChild variant="gold">
            <Link href="/admin/blog/new">
              <Plus className="h-4 w-4" /> New post
            </Link>
          </Button>
        </div>
      </div>

      {loadError && (
        <p className="mt-6 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{loadError}</p>
      )}

      <div className="mt-6 overflow-x-auto rounded-xl border border-border/70 bg-white shadow-soft">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-border/70 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Published</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Author</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && !loadError && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                  No posts yet — run <code className="text-xs">node scripts/migrate-content.mjs</code> or write one.
                </td>
              </tr>
            )}
            {rows.map((p) => (
              <tr key={p.id} className="border-b border-border/40 transition hover:bg-ivory/60 last:border-0">
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{p.date_published}</td>
                <td className="px-4 py-3">
                  <Link href={`/admin/blog/${p.id}`} className="font-medium text-emerald hover:underline">
                    {p.title}
                  </Link>
                  <span className="block text-xs text-muted-foreground">/blog/{p.slug}</span>
                </td>
                <td className="px-4 py-3">{p.category_slug}</td>
                <td className="px-4 py-3">{p.author}</td>
                <td className="px-4 py-3">
                  <Badge variant={p.status === "published" ? "default" : "outline"}>{p.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
