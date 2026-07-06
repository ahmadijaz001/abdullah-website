import { createSupabaseAdmin, hasAdminEnv } from "@/lib/supabase/server";
import { CategoryManager, type CategoryRow } from "@/components/admin/category-manager";

export const dynamic = "force-dynamic";

export default async function AdminBlogCategoriesPage() {
  let categories: CategoryRow[] = [];
  let counts: Record<string, number> = {};
  let loadError: string | null = null;

  if (hasAdminEnv()) {
    const supabase = createSupabaseAdmin();
    const [{ data, error }, { data: posts }] = await Promise.all([
      supabase.from("blog_categories").select("*").order("sort_order", { ascending: true }),
      supabase.from("blog_posts").select("category_slug"),
    ]);
    if (error) loadError = `${error.message} — run supabase/cms-schema.sql first.`;
    categories = (data as CategoryRow[]) ?? [];
    counts = (posts ?? []).reduce<Record<string, number>>((acc, p) => {
      acc[p.category_slug] = (acc[p.category_slug] ?? 0) + 1;
      return acc;
    }, {});
  } else {
    loadError = "Supabase is not configured.";
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl text-ink">Blog categories</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Categories power /blog/category/… pages and the chips on the blog index.
      </p>
      {loadError ? (
        <p className="mt-6 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{loadError}</p>
      ) : (
        <CategoryManager initialCategories={categories} postCounts={counts} />
      )}
    </div>
  );
}
