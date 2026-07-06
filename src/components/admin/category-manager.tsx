"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { saveBlogCategory, deleteBlogCategory } from "@/app/admin/actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export type CategoryRow = {
  id: string;
  slug: string;
  name: string;
  description: string;
  sort_order: number;
};

function CategoryEditor({
  category,
  postCount,
  onDone,
}: {
  category: CategoryRow | null;
  postCount?: number;
  onDone: () => void;
}) {
  const [name, setName] = React.useState(category?.name ?? "");
  const [slug, setSlug] = React.useState(category?.slug ?? "");
  const [description, setDescription] = React.useState(category?.description ?? "");
  const [sortOrder, setSortOrder] = React.useState(category?.sort_order ?? 0);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function save() {
    setBusy(true);
    setError(null);
    const result = await saveBlogCategory({
      id: category?.id,
      name,
      slug,
      description,
      sort_order: sortOrder,
    });
    setBusy(false);
    if (result.ok) {
      if (!category) {
        setName("");
        setSlug("");
        setDescription("");
      }
      onDone();
    } else {
      setError(result.error);
    }
  }

  async function remove() {
    if (!category) return;
    const warning = postCount
      ? `"${category.name}" has ${postCount} post(s). Deleting it leaves those posts without a category page. Continue?`
      : `Delete category "${category.name}"?`;
    if (!window.confirm(warning)) return;
    setBusy(true);
    const result = await deleteBlogCategory(category.id);
    setBusy(false);
    if (result.ok) onDone();
    else setError(result.error);
  }

  return (
    <div className="rounded-xl border border-border/70 bg-white p-4 shadow-soft">
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_80px]">
        <Input
          placeholder="Name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (!category)
              setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""));
          }}
        />
        <Input placeholder="slug" value={slug} onChange={(e) => setSlug(e.target.value)} />
        <Input
          type="number"
          title="Sort order"
          value={sortOrder}
          onChange={(e) => setSortOrder(Number(e.target.value))}
        />
      </div>
      <Input
        className="mt-3"
        placeholder="Short description (shown on the category page)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div className="mt-3 flex items-center gap-3">
        <Button size="sm" variant={category ? "outline" : "gold"} disabled={busy} onClick={save}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : category ? "Save" : <><Plus className="h-4 w-4" /> Add category</>}
        </Button>
        {category && (
          <button
            type="button"
            onClick={remove}
            disabled={busy}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" /> Delete
          </button>
        )}
        {typeof postCount === "number" && (
          <span className="ml-auto text-xs text-muted-foreground">{postCount} post(s)</span>
        )}
        {error && <span className="text-sm text-destructive">{error}</span>}
      </div>
    </div>
  );
}

export function CategoryManager({
  initialCategories,
  postCounts,
}: {
  initialCategories: CategoryRow[];
  postCounts: Record<string, number>;
}) {
  const router = useRouter();
  const refresh = () => router.refresh();

  return (
    <div className="mt-6 space-y-4">
      <div>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Add a category
        </h2>
        <CategoryEditor category={null} onDone={refresh} />
      </div>
      <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Existing categories
      </h2>
      {initialCategories.length === 0 && (
        <p className="text-sm text-muted-foreground">
          None yet — run <code className="text-xs">node scripts/migrate-content.mjs</code> to import
          the original 8 categories.
        </p>
      )}
      {initialCategories.map((c) => (
        <CategoryEditor key={c.id} category={c} postCount={postCounts[c.slug] ?? 0} onDone={refresh} />
      ))}
    </div>
  );
}
