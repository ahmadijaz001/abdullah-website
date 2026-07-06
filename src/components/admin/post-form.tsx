"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Heading2, List, Pilcrow, Plus, Trash2 } from "lucide-react";
import { saveBlogPost, deleteBlogPost } from "@/app/admin/actions";
import type { BlogPostCms } from "@/lib/cms-schemas";
import {
  TextField,
  TextareaField,
  SelectField,
  ListField,
  ChecklistField,
  SaveBar,
  Field,
} from "@/components/admin/fields";
import { ImageUpload } from "@/components/admin/image-upload";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

/** Editable representation of a ContentBlock ({h2}|{p}|{ul}). */
type EditableBlock = { type: "h2" | "p" | "ul"; text: string };

function toEditable(content: any[]): EditableBlock[] {
  return (content ?? []).map((b) => {
    if ("h2" in b) return { type: "h2" as const, text: b.h2 };
    if ("ul" in b) return { type: "ul" as const, text: (b.ul as string[]).join("\n") };
    return { type: "p" as const, text: b.p ?? "" };
  });
}

function fromEditable(blocks: EditableBlock[]) {
  return blocks
    .filter((b) => b.text.trim())
    .map((b) => {
      if (b.type === "h2") return { h2: b.text.trim() };
      if (b.type === "ul") return { ul: b.text.split("\n").map((s) => s.trim()).filter(Boolean) };
      return { p: b.text.trim() };
    });
}

const EMPTY: Omit<BlogPostCms, "content"> = {
  slug: "",
  title: "",
  category_slug: "",
  excerpt: "",
  seo_title: "",
  meta_description: "",
  keywords: [],
  image: "",
  image_alt: "",
  author: "The Alnahda Academy Team",
  date_published: new Date().toISOString().slice(0, 10),
  reading_minutes: 5,
  related_courses: [],
  status: "published",
};

export function PostForm({
  initial,
  categories,
  courses,
}: {
  initial: (BlogPostCms & { id: string }) | null;
  categories: { slug: string; name: string }[];
  courses: { slug: string; name: string }[];
}) {
  const router = useRouter();
  const [post, setPost] = React.useState<Omit<BlogPostCms, "content">>(
    initial ?? { ...EMPTY, category_slug: categories[0]?.slug ?? "" }
  );
  const [blocks, setBlocks] = React.useState<EditableBlock[]>(
    initial ? toEditable(initial.content) : [{ type: "p", text: "" }]
  );
  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function set<K extends keyof Omit<BlogPostCms, "content">>(key: K, value: BlogPostCms[K]) {
    setPost((p) => ({ ...p, [key]: value }));
    setSaved(false);
  }

  function updateBlock(i: number, changes: Partial<EditableBlock>) {
    setBlocks((prev) => prev.map((b, j) => (j === i ? { ...b, ...changes } : b)));
    setSaved(false);
  }

  function moveBlock(i: number, dir: -1 | 1) {
    setBlocks((prev) => {
      const next = [...prev];
      const j = i + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const result = await saveBlogPost({
      ...post,
      seo_title: post.seo_title || post.title,
      content: fromEditable(blocks),
      id: initial?.id,
    });
    setSaving(false);
    if (result.ok) {
      setSaved(true);
      if (!initial) router.replace(`/admin/blog/${result.id}`);
      router.refresh();
    } else {
      setError(result.error);
    }
  }

  async function handleDelete() {
    if (!initial) return;
    if (!window.confirm(`Delete "${initial.title}" permanently? Its page will return 404.`)) return;
    setSaving(true);
    const result = await deleteBlogPost(initial.id);
    if (result.ok) {
      router.replace("/admin/blog");
      router.refresh();
    } else {
      setError(result.error);
      setSaving(false);
    }
  }

  const blockMeta = {
    h2: { icon: Heading2, label: "Heading" },
    p: { icon: Pilcrow, label: "Paragraph" },
    ul: { icon: List, label: "Bullet list" },
  } as const;

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-6 rounded-xl border border-border/70 bg-white p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Title" className="sm:col-span-2" value={post.title} onChange={(e) => set("title", e.target.value)} required />
        <TextField
          label="Slug"
          hint="URL: /blog/<slug>"
          value={post.slug}
          onChange={(e) => set("slug", e.target.value)}
          required
        />
        <SelectField
          label="Category"
          value={post.category_slug}
          onChange={(e) => set("category_slug", e.target.value)}
          options={categories.map((c) => ({ value: c.slug, label: c.name }))}
        />
        <TextField label="Author" value={post.author} onChange={(e) => set("author", e.target.value)} required />
        <div className="grid grid-cols-2 gap-4">
          <TextField
            label="Published date"
            type="date"
            value={post.date_published}
            onChange={(e) => set("date_published", e.target.value)}
            required
          />
          <TextField
            label="Read (min)"
            type="number"
            value={post.reading_minutes}
            onChange={(e) => set("reading_minutes", Number(e.target.value))}
          />
        </div>
      </div>

      <TextareaField label="Excerpt" rows={2} value={post.excerpt} onChange={(e) => set("excerpt", e.target.value)} required />

      <ImageUpload label="Featured image" value={post.image} onChange={(url) => set("image", url)} />
      <TextField label="Image alt text" value={post.image_alt} onChange={(e) => set("image_alt", e.target.value)} />

      {/* Content blocks */}
      <Field label="Article content" hint="Build the article from headings, paragraphs and lists.">
        <div className="space-y-3">
          {blocks.map((block, i) => {
            const Meta = blockMeta[block.type];
            return (
              <div key={i} className="rounded-lg border border-border/70 bg-ivory/40 p-3">
                <div className="mb-2 flex items-center gap-2">
                  <Meta.icon className="h-4 w-4 text-emerald" />
                  <select
                    value={block.type}
                    onChange={(e) => updateBlock(i, { type: e.target.value as EditableBlock["type"] })}
                    className="rounded-md border border-input bg-white px-2 py-1 text-xs font-medium text-ink"
                  >
                    <option value="h2">Heading</option>
                    <option value="p">Paragraph</option>
                    <option value="ul">Bullet list</option>
                  </select>
                  <div className="ml-auto flex items-center gap-1 text-muted-foreground">
                    <button type="button" aria-label="Move up" onClick={() => moveBlock(i, -1)} disabled={i === 0} className="p-1 hover:text-ink disabled:opacity-30">
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button type="button" aria-label="Move down" onClick={() => moveBlock(i, 1)} disabled={i === blocks.length - 1} className="p-1 hover:text-ink disabled:opacity-30">
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Remove block"
                      onClick={() => setBlocks((prev) => prev.filter((_, j) => j !== i))}
                      className="p-1 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                {block.type === "h2" ? (
                  <Input
                    placeholder="Heading text"
                    value={block.text}
                    onChange={(e) => updateBlock(i, { text: e.target.value })}
                    className="bg-white font-semibold"
                  />
                ) : (
                  <Textarea
                    placeholder={block.type === "ul" ? "One bullet point per line" : "Paragraph text"}
                    rows={block.type === "ul" ? 4 : 3}
                    value={block.text}
                    onChange={(e) => updateBlock(i, { text: e.target.value })}
                    className="bg-white"
                  />
                )}
              </div>
            );
          })}
          <div className="flex flex-wrap gap-2">
            {(Object.keys(blockMeta) as EditableBlock["type"][]).map((type) => (
              <Button
                key={type}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setBlocks((prev) => [...prev, { type, text: "" }])}
              >
                <Plus className="h-4 w-4" /> {blockMeta[type].label}
              </Button>
            ))}
          </div>
        </div>
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="SEO title (optional)"
          hint="Defaults to the post title."
          value={post.seo_title}
          onChange={(e) => set("seo_title", e.target.value)}
        />
        <ListField label="SEO keywords" value={post.keywords} onChange={(v) => set("keywords", v)} rows={3} />
      </div>
      <TextareaField
        label="Meta description"
        rows={2}
        value={post.meta_description}
        onChange={(e) => set("meta_description", e.target.value)}
      />

      {courses.length > 0 && (
        <ChecklistField
          label="Related courses"
          hint='Shown as "Learn this with a teacher" links inside the article.'
          options={courses.map((c) => ({ value: c.slug, label: c.name }))}
          value={post.related_courses}
          onChange={(v) => set("related_courses", v)}
        />
      )}

      <SelectField
        label="Status"
        className="w-44"
        value={post.status}
        onChange={(e) => set("status", e.target.value as BlogPostCms["status"])}
        options={[
          { value: "published", label: "Published" },
          { value: "draft", label: "Draft (hidden)" },
        ]}
      />

      <SaveBar saving={saving} error={error} saved={saved}>
        {initial && (
          <Button type="button" variant="ghost" onClick={handleDelete} className="text-destructive hover:bg-destructive/10">
            <Trash2 className="h-4 w-4" /> Delete
          </Button>
        )}
      </SaveBar>
    </form>
  );
}
