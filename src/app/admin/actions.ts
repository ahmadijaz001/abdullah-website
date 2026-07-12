"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { z } from "zod";
import { assertAdmin, createSupabaseAdmin, createSupabaseServer } from "@/lib/supabase/server";
import {
  courseCmsSchema,
  teacherCmsSchema,
  testimonialCmsSchema,
  blogCategoryCmsSchema,
  blogPostCmsSchema,
  leadUpdateSchema,
  contactSettingsSchema,
} from "@/lib/cms-schemas";
import { SETTINGS_BUCKET, CONTACT_SETTINGS_FILE } from "@/lib/site-settings";

/**
 * Admin server actions — every mutation the CMS performs.
 * Each action: (1) verifies the signed-in admin, (2) validates with zod,
 * (3) writes via the service-role client, (4) revalidates the public site so
 * changes go live immediately without a redeploy.
 */

export type ActionResult = { ok: true; id?: string } | { ok: false; error: string };

/** The whole site is small — revalidate everything after any content change. */
function revalidateSite() {
  revalidatePath("/", "layout");
}

function firstZodError(err: z.ZodError): string {
  const issue = err.issues[0];
  return issue ? `${issue.path.join(".") || "form"}: ${issue.message}` : "Invalid input.";
}

async function saveRow(table: string, schema: z.ZodTypeAny, input: unknown): Promise<ActionResult> {
  try {
    await assertAdmin();
    const parsed = schema.safeParse(input);
    if (!parsed.success) return { ok: false, error: firstZodError(parsed.error) };

    const { id, ...values } = parsed.data as { id?: string } & Record<string, unknown>;
    const supabase = createSupabaseAdmin();
    const query = id
      ? supabase.from(table).update(values).eq("id", id).select("id").single()
      : supabase.from(table).insert(values).select("id").single();
    const { data, error } = await query;
    if (error) {
      if (error.code === "23505") return { ok: false, error: "That slug is already in use." };
      return { ok: false, error: error.message };
    }
    revalidateSite();
    return { ok: true, id: data?.id };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Something went wrong." };
  }
}

async function deleteRow(table: string, id: string): Promise<ActionResult> {
  try {
    await assertAdmin();
    const supabase = createSupabaseAdmin();
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidateSite();
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Something went wrong." };
  }
}

/* ── Content CRUD ───────────────────────────────────────────────────────── */

export async function saveCourse(input: unknown) {
  return saveRow("courses", courseCmsSchema, input);
}
export async function deleteCourse(id: string) {
  return deleteRow("courses", id);
}

export async function saveTeacher(input: unknown) {
  return saveRow("teachers", teacherCmsSchema, input);
}
export async function deleteTeacher(id: string) {
  return deleteRow("teachers", id);
}

export async function saveTestimonial(input: unknown) {
  return saveRow("testimonials", testimonialCmsSchema, input);
}
export async function deleteTestimonial(id: string) {
  return deleteRow("testimonials", id);
}

export async function saveBlogCategory(input: unknown) {
  return saveRow("blog_categories", blogCategoryCmsSchema, input);
}
export async function deleteBlogCategory(id: string) {
  return deleteRow("blog_categories", id);
}

export async function saveBlogPost(input: unknown) {
  return saveRow("blog_posts", blogPostCmsSchema, input);
}
export async function deleteBlogPost(id: string) {
  return deleteRow("blog_posts", id);
}

/* ── Leads ──────────────────────────────────────────────────────────────── */

export async function updateLead(input: unknown): Promise<ActionResult> {
  try {
    await assertAdmin();
    const parsed = leadUpdateSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: firstZodError(parsed.error) };
    const { id, ...values } = parsed.data;
    const supabase = createSupabaseAdmin();
    const { error } = await supabase.from("leads").update(values).eq("id", id);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Something went wrong." };
  }
}

export async function deleteLead(id: string) {
  return deleteRow("leads", id);
}

/* ── Site settings (JSON in the private "config" bucket) ────────────────── */

export async function saveContactSettings(input: unknown): Promise<ActionResult> {
  try {
    await assertAdmin();
    const parsed = contactSettingsSchema.safeParse(input);
    if (!parsed.success) return { ok: false, error: firstZodError(parsed.error) };

    const supabase = createSupabaseAdmin();
    // First save ever: create the private settings bucket (no-op afterwards).
    await supabase.storage.createBucket(SETTINGS_BUCKET, { public: false });
    const { error } = await supabase.storage
      .from(SETTINGS_BUCKET)
      .upload(CONTACT_SETTINGS_FILE, JSON.stringify(parsed.data, null, 2), {
        contentType: "application/json",
        upsert: true,
      });
    if (error) return { ok: false, error: error.message };
    revalidateSite();
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Something went wrong." };
  }
}

/* ── Media (Supabase Storage "media" bucket) ────────────────────────────── */

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/svg+xml", "image/gif"];

export async function uploadMedia(
  formData: FormData
): Promise<{ ok: true; url: string; path: string } | { ok: false; error: string }> {
  try {
    await assertAdmin();
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Choose a file first." };
    if (!ALLOWED_TYPES.includes(file.type)) return { ok: false, error: "Only image files are allowed." };
    if (file.size > MAX_UPLOAD_BYTES) return { ok: false, error: "Image must be under 8 MB." };

    const clean = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "");
    const path = `${Date.now()}-${clean || "image"}`;

    const supabase = createSupabaseAdmin();
    const { error } = await supabase.storage.from("media").upload(path, file, {
      contentType: file.type,
      cacheControl: "31536000",
    });
    if (error) return { ok: false, error: error.message };

    const { data } = supabase.storage.from("media").getPublicUrl(path);
    return { ok: true, url: data.publicUrl, path };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Upload failed." };
  }
}

export async function deleteMedia(path: string): Promise<ActionResult> {
  try {
    await assertAdmin();
    const supabase = createSupabaseAdmin();
    const { error } = await supabase.storage.from("media").remove([path]);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Delete failed." };
  }
}

/* ── Auth ───────────────────────────────────────────────────────────────── */

export async function signOutAdmin() {
  const supabase = await createSupabaseServer();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
