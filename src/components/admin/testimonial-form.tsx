"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { saveTestimonial, deleteTestimonial } from "@/app/admin/actions";
import type { TestimonialCms } from "@/lib/cms-schemas";
import { TextField, TextareaField, SelectField, SaveBar } from "@/components/admin/fields";
import { Button } from "@/components/ui/button";

const EMPTY: TestimonialCms = {
  name: "",
  role: "",
  location: "",
  rating: 5,
  body: "",
  course: "",
  status: "published",
  sort_order: 0,
};

export function TestimonialForm({
  initial,
  courseNames,
}: {
  initial: (TestimonialCms & { id: string }) | null;
  courseNames: string[];
}) {
  const router = useRouter();
  const [item, setItem] = React.useState<TestimonialCms>(initial ?? EMPTY);
  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function set<K extends keyof TestimonialCms>(key: K, value: TestimonialCms[K]) {
    setItem((t) => ({ ...t, [key]: value }));
    setSaved(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const result = await saveTestimonial({ ...item, course: item.course || null, id: initial?.id });
    setSaving(false);
    if (result.ok) {
      setSaved(true);
      if (!initial) router.replace(`/admin/testimonials/${result.id}`);
      router.refresh();
    } else {
      setError(result.error);
    }
  }

  async function handleDelete() {
    if (!initial) return;
    if (!window.confirm("Delete this testimonial permanently?")) return;
    setSaving(true);
    const result = await deleteTestimonial(initial.id);
    if (result.ok) {
      router.replace("/admin/testimonials");
      router.refresh();
    } else {
      setError(result.error);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-6 rounded-xl border border-border/70 bg-white p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Name" hint='e.g. "Sara A."' value={item.name} onChange={(e) => set("name", e.target.value)} required />
        <TextField label="Role" hint='e.g. "Mother of two"' value={item.role} onChange={(e) => set("role", e.target.value)} />
        <TextField label="Location" hint='e.g. "Texas, USA"' value={item.location} onChange={(e) => set("location", e.target.value)} />
        <SelectField
          label="Rating"
          value={String(item.rating)}
          onChange={(e) => set("rating", Number(e.target.value))}
          options={[5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${n} star${n > 1 ? "s" : ""}` }))}
        />
        <SelectField
          label="Course (optional)"
          value={item.course ?? ""}
          onChange={(e) => set("course", e.target.value)}
          options={[{ value: "", label: "— none —" }, ...courseNames.map((n) => ({ value: n, label: n }))]}
        />
        <TextField
          label="Sort order"
          type="number"
          value={item.sort_order}
          onChange={(e) => set("sort_order", Number(e.target.value))}
        />
      </div>

      <TextareaField label="Testimonial" rows={4} value={item.body} onChange={(e) => set("body", e.target.value)} required />

      <SelectField
        label="Status"
        className="w-44"
        value={item.status}
        onChange={(e) => set("status", e.target.value as TestimonialCms["status"])}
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
