"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { saveCourse, deleteCourse } from "@/app/admin/actions";
import type { CourseCms } from "@/lib/cms-schemas";
import {
  TextField,
  TextareaField,
  SelectField,
  ListField,
  CheckboxField,
  ChecklistField,
  SaveBar,
  Field,
} from "@/components/admin/fields";
import { ImageUpload } from "@/components/admin/image-upload";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const EMPTY: CourseCms = {
  slug: "",
  name: "",
  short_name: "",
  category: "Quran",
  level: "All levels",
  duration: "",
  price_plan_id: "standard",
  tagline: "",
  seo_title: "",
  meta_description: "",
  keywords: [],
  image: "",
  image_alt: "",
  overview: [],
  who_for: [],
  benefits: [],
  outcomes: [],
  faqs: [],
  related: [],
  featured: false,
  status: "published",
  sort_order: 0,
};

export function CourseForm({
  initial,
  allCourses,
}: {
  initial: (CourseCms & { id: string }) | null;
  allCourses: { slug: string; name: string }[];
}) {
  const router = useRouter();
  const [course, setCourse] = React.useState<CourseCms>(initial ?? EMPTY);
  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function set<K extends keyof CourseCms>(key: K, value: CourseCms[K]) {
    setCourse((c) => ({ ...c, [key]: value }));
    setSaved(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const result = await saveCourse({ ...course, id: initial?.id });
    setSaving(false);
    if (result.ok) {
      setSaved(true);
      if (!initial) router.replace(`/admin/courses/${result.id}`);
      router.refresh();
    } else {
      setError(result.error);
    }
  }

  async function handleDelete() {
    if (!initial) return;
    if (!window.confirm(`Delete "${initial.name}" permanently? Its page will return 404.`)) return;
    setSaving(true);
    const result = await deleteCourse(initial.id);
    if (result.ok) {
      router.replace("/admin/courses");
      router.refresh();
    } else {
      setError(result.error);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-6 rounded-xl border border-border/70 bg-white p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Name" value={course.name} onChange={(e) => set("name", e.target.value)} required />
        <TextField
          label="Short name"
          hint="Used in tight spaces (e.g. the trial form title)."
          value={course.short_name}
          onChange={(e) => set("short_name", e.target.value)}
          required
        />
        <TextField
          label="Slug"
          hint="URL: /courses/<slug>. Changing it breaks existing links."
          value={course.slug}
          onChange={(e) => set("slug", e.target.value)}
          required
        />
        <SelectField
          label="Category"
          value={course.category}
          onChange={(e) => set("category", e.target.value as CourseCms["category"])}
          options={["Quran", "Arabic", "Islamic Studies", "Programs"].map((v) => ({ value: v, label: v }))}
        />
        <TextField
          label="Level"
          hint='e.g. "Beginner", "All levels", "Intermediate–Advanced"'
          value={course.level}
          onChange={(e) => set("level", e.target.value)}
          required
        />
        <TextField
          label="Typical duration"
          hint='e.g. "2–4 months (typical)"'
          value={course.duration}
          onChange={(e) => set("duration", e.target.value)}
          required
        />
        <SelectField
          label="Pricing plan (the “from” price)"
          value={course.price_plan_id}
          onChange={(e) => set("price_plan_id", e.target.value as CourseCms["price_plan_id"])}
          options={["starter", "standard", "plus", "intensive", "hifz"].map((v) => ({ value: v, label: v }))}
        />
        <TextField
          label="Sort order"
          type="number"
          hint="Lower numbers appear first."
          value={course.sort_order}
          onChange={(e) => set("sort_order", Number(e.target.value))}
        />
      </div>

      <TextareaField label="Tagline" rows={2} value={course.tagline} onChange={(e) => set("tagline", e.target.value)} required />

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="SEO title" value={course.seo_title} onChange={(e) => set("seo_title", e.target.value)} required />
        <ListField label="SEO keywords" value={course.keywords} onChange={(v) => set("keywords", v)} rows={3} />
      </div>
      <TextareaField
        label="Meta description"
        rows={3}
        value={course.meta_description}
        onChange={(e) => set("meta_description", e.target.value)}
        required
      />

      <ImageUpload
        label="Image (optional)"
        hint="Course cards use the branded SVG cover; this image is kept for future use / sharing."
        value={course.image}
        onChange={(url) => set("image", url)}
      />
      <TextField label="Image alt text" value={course.image_alt} onChange={(e) => set("image_alt", e.target.value)} />

      <ListField
        label="Overview paragraphs"
        hint="One paragraph per line."
        value={course.overview}
        onChange={(v) => set("overview", v)}
        rows={6}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <ListField label="Who it's for" value={course.who_for} onChange={(v) => set("who_for", v)} />
        <ListField label="Benefits" value={course.benefits} onChange={(v) => set("benefits", v)} />
      </div>
      <ListField label="Outcomes (what you'll achieve)" value={course.outcomes} onChange={(v) => set("outcomes", v)} />

      {/* FAQs */}
      <Field label="FAQs">
        <div className="space-y-3">
          {course.faqs.map((faq, i) => (
            <div key={i} className="rounded-lg border border-border/70 p-3">
              <div className="flex items-start gap-2">
                <div className="flex-1 space-y-2">
                  <Input
                    placeholder="Question"
                    value={faq.q}
                    onChange={(e) =>
                      set("faqs", course.faqs.map((f, j) => (j === i ? { ...f, q: e.target.value } : f)))
                    }
                  />
                  <Textarea
                    placeholder="Answer"
                    rows={2}
                    value={faq.a}
                    onChange={(e) =>
                      set("faqs", course.faqs.map((f, j) => (j === i ? { ...f, a: e.target.value } : f)))
                    }
                  />
                </div>
                <button
                  type="button"
                  aria-label="Remove FAQ"
                  onClick={() => set("faqs", course.faqs.filter((_, j) => j !== i))}
                  className="mt-1 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={() => set("faqs", [...course.faqs, { q: "", a: "" }])}>
            <Plus className="h-4 w-4" /> Add FAQ
          </Button>
        </div>
      </Field>

      {allCourses.length > 0 && (
        <ChecklistField
          label="Related courses"
          hint="Shown at the bottom of the course page."
          options={allCourses.map((c) => ({ value: c.slug, label: c.name }))}
          value={course.related}
          onChange={(v) => set("related", v)}
        />
      )}

      <div className="flex flex-wrap items-center gap-6">
        <CheckboxField label="Featured on homepage" checked={course.featured} onChange={(v) => set("featured", v)} />
        <SelectField
          label="Status"
          className="w-40"
          value={course.status}
          onChange={(e) => set("status", e.target.value as CourseCms["status"])}
          options={[
            { value: "published", label: "Published" },
            { value: "draft", label: "Draft (hidden)" },
          ]}
        />
      </div>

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
