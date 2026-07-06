"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { saveTeacher, deleteTeacher } from "@/app/admin/actions";
import type { TeacherCms } from "@/lib/cms-schemas";
import {
  TextField,
  TextareaField,
  SelectField,
  ListField,
  CheckboxField,
  SaveBar,
} from "@/components/admin/fields";
import { ImageUpload } from "@/components/admin/image-upload";
import { Button } from "@/components/ui/button";

const EMPTY: TeacherCms = {
  slug: "",
  name: "",
  gender: "male",
  title: "",
  country: "",
  languages: [],
  specialties: [],
  credentials: [],
  experience_years: 0,
  bio: "",
  image: "",
  featured: false,
  status: "published",
  sort_order: 0,
};

export function TeacherForm({ initial }: { initial: (TeacherCms & { id: string }) | null }) {
  const router = useRouter();
  const [teacher, setTeacher] = React.useState<TeacherCms>(initial ?? EMPTY);
  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function set<K extends keyof TeacherCms>(key: K, value: TeacherCms[K]) {
    setTeacher((t) => ({ ...t, [key]: value }));
    setSaved(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const result = await saveTeacher({ ...teacher, id: initial?.id });
    setSaving(false);
    if (result.ok) {
      setSaved(true);
      if (!initial) router.replace(`/admin/teachers/${result.id}`);
      router.refresh();
    } else {
      setError(result.error);
    }
  }

  async function handleDelete() {
    if (!initial) return;
    if (!window.confirm(`Delete "${initial.name}" permanently?`)) return;
    setSaving(true);
    const result = await deleteTeacher(initial.id);
    if (result.ok) {
      router.replace("/admin/teachers");
      router.refresh();
    } else {
      setError(result.error);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-6 rounded-xl border border-border/70 bg-white p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Name" value={teacher.name} onChange={(e) => set("name", e.target.value)} required />
        <TextField
          label="Slug"
          hint="Unique id, e.g. shaykh-ahmad"
          value={teacher.slug}
          onChange={(e) => set("slug", e.target.value)}
          required
        />
        <TextField
          label="Title"
          hint='e.g. "Quran & Tajweed Specialist · Ijazah Holder"'
          value={teacher.title}
          onChange={(e) => set("title", e.target.value)}
          required
        />
        <SelectField
          label="Gender"
          value={teacher.gender}
          onChange={(e) => set("gender", e.target.value as TeacherCms["gender"])}
          options={[
            { value: "male", label: "Male" },
            { value: "female", label: "Female" },
          ]}
        />
        <TextField label="Country" value={teacher.country} onChange={(e) => set("country", e.target.value)} required />
        <TextField
          label="Years of experience"
          type="number"
          value={teacher.experience_years}
          onChange={(e) => set("experience_years", Number(e.target.value))}
        />
        <TextField
          label="Sort order"
          type="number"
          hint="Lower numbers appear first."
          value={teacher.sort_order}
          onChange={(e) => set("sort_order", Number(e.target.value))}
        />
      </div>

      <ImageUpload label="Photo" value={teacher.image} onChange={(url) => set("image", url)} />

      <TextareaField label="Bio" rows={4} value={teacher.bio} onChange={(e) => set("bio", e.target.value)} required />

      <div className="grid gap-4 sm:grid-cols-3">
        <ListField label="Languages" value={teacher.languages} onChange={(v) => set("languages", v)} />
        <ListField label="Specialties" value={teacher.specialties} onChange={(v) => set("specialties", v)} />
        <ListField label="Credentials" value={teacher.credentials} onChange={(v) => set("credentials", v)} />
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <CheckboxField label="Featured on homepage" checked={teacher.featured} onChange={(v) => set("featured", v)} />
        <SelectField
          label="Status"
          className="w-40"
          value={teacher.status}
          onChange={(e) => set("status", e.target.value as TeacherCms["status"])}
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
