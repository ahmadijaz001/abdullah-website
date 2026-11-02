import { cache } from "react";
import { createSupabaseAdmin, hasAdminEnv } from "@/lib/supabase/server";
import { courses as staticCourses, type Course } from "@/data/courses";
import { teachers as staticTeachers, type Teacher } from "@/data/teachers";
import { testimonials as staticTestimonials, type Testimonial } from "@/data/testimonials";
import {
  blogPosts as staticPosts,
  blogCategories as staticCategories,
  type BlogPost,
  type BlogCategory,
  type ContentBlock,
} from "@/data/blog";

/**
 * CMS data access — the public site reads content through these functions.
 * ───────────────────────────────────────────────────────────────────────────
 * When Supabase is configured, published rows come from the database (managed
 * in /admin). If Supabase is missing or unreachable, everything falls back to
 * the static files in /src/data, so the site can never break. Pages using
 * these export `revalidate`, and every admin save calls revalidatePath, so
 * edits appear on the live site without a redeploy.
 */

/* ── Row mappers (snake_case DB → existing camelCase types) ─────────────── */

type Row = Record<string, any>;

function rowToCourse(r: Row): Course {
  return {
    slug: r.slug,
    name: r.name,
    shortName: r.short_name,
    category: r.category,
    level: r.level,
    duration: r.duration,
    pricePlanId: r.price_plan_id,
    tagline: r.tagline,
    seoTitle: r.seo_title,
    metaDescription: r.meta_description,
    keywords: r.keywords ?? [],
    image: r.image ?? "",
    imageAlt: r.image_alt ?? "",
    overview: r.overview ?? [],
    whoFor: r.who_for ?? [],
    benefits: r.benefits ?? [],
    outcomes: r.outcomes ?? [],
    faqs: (r.faqs ?? []) as Course["faqs"],
    related: r.related ?? [],
    featured: r.featured ?? false,
  };
}

function rowToTeacher(r: Row): Teacher {
  return {
    slug: r.slug,
    name: r.name,
    gender: r.gender,
    title: r.title,
    country: r.country,
    languages: r.languages ?? [],
    specialties: r.specialties ?? [],
    credentials: r.credentials ?? [],
    experienceYears: r.experience_years ?? 0,
    bio: r.bio ?? "",
    image: r.image ?? "",
    featured: r.featured ?? false,
  };
}

function rowToTestimonial(r: Row): Testimonial {
  return {
    name: r.name,
    role: r.role ?? "",
    location: r.location ?? "",
    rating: r.rating ?? 5,
    body: r.body,
    course: r.course ?? undefined,
  };
}

function rowToCategory(r: Row): BlogCategory {
  return { slug: r.slug, name: r.name, description: r.description ?? "" };
}

function rowToPost(r: Row): BlogPost {
  return {
    slug: r.slug,
    title: r.title,
    category: r.category_slug,
    excerpt: r.excerpt ?? "",
    seoTitle: r.seo_title || r.title,
    metaDescription: r.meta_description ?? "",
    keywords: r.keywords ?? [],
    image: r.image ?? "",
    imageAlt: r.image_alt ?? "",
    author: r.author ?? "",
    datePublished:
      typeof r.date_published === "string"
        ? r.date_published
        : new Date(r.date_published).toISOString().slice(0, 10),
    readingMinutes: r.reading_minutes ?? 5,
    relatedCourses: r.related_courses ?? [],
    content: (r.content ?? []) as ContentBlock[],
  };
}

/* ── Fetch helpers ──────────────────────────────────────────────────────── */

/**
 * Returns null (→ static fallback) when Supabase is unavailable or the query
 * fails. An empty result also falls back unless `fallbackWhenEmpty` is false —
 * use that for content the owner adds/removes freely, so deleting the last
 * item in /admin really empties the section instead of reviving sample data.
 */
async function fetchPublished(
  table: string,
  orderBy: string,
  ascending: boolean,
  { fallbackWhenEmpty = true }: { fallbackWhenEmpty?: boolean } = {},
): Promise<Row[] | null> {
  if (!hasAdminEnv()) return null;
  try {
    const supabase = createSupabaseAdmin();
    let query = supabase.from(table).select("*").order(orderBy, { ascending });
    if (table !== "blog_categories") query = query.eq("status", "published");
    const { data, error } = await query;
    if (error) throw error;
    // Empty table usually means content was never migrated — use the static files.
    if (!data || data.length === 0) return fallbackWhenEmpty ? null : [];
    return data;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(`[cms] falling back to static data for "${table}":`, err);
    return null;
  }
}

/* ── Courses ────────────────────────────────────────────────────────────── */

export const getAllCourses = cache(async (): Promise<Course[]> => {
  const rows = await fetchPublished("courses", "sort_order", true);
  return rows ? rows.map(rowToCourse) : staticCourses;
});

export async function getCourseBySlug(slug: string): Promise<Course | undefined> {
  return (await getAllCourses()).find((c) => c.slug === slug);
}

export async function getFeaturedCourseList(limit = 6): Promise<Course[]> {
  const all = await getAllCourses();
  const featured = all.filter((c) => c.featured);
  return (featured.length >= limit ? featured : all).slice(0, limit);
}

export async function getCourseSlugList(): Promise<string[]> {
  return (await getAllCourses()).map((c) => c.slug);
}

/** Display names for the lead-form "Course interested in" picker. */
export async function getCourseOptionList(): Promise<string[]> {
  const all = await getAllCourses();
  return [...all.map((c) => c.name), "Not sure yet — help me choose"];
}

/* ── Teachers ───────────────────────────────────────────────────────────── */

export const getAllTeachers = cache(async (): Promise<Teacher[]> => {
  const rows = await fetchPublished("teachers", "sort_order", true, { fallbackWhenEmpty: false });
  return rows ? rows.map(rowToTeacher) : staticTeachers;
});

export async function getFeaturedTeacherList(limit = 4): Promise<Teacher[]> {
  const all = await getAllTeachers();
  const featured = all.filter((t) => t.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

/* ── Testimonials ───────────────────────────────────────────────────────── */

export const getAllTestimonials = cache(async (): Promise<Testimonial[]> => {
  const rows = await fetchPublished("testimonials", "sort_order", true);
  return rows ? rows.map(rowToTestimonial) : staticTestimonials;
});

/* ── Blog ───────────────────────────────────────────────────────────────── */

export const getAllBlogCategories = cache(async (): Promise<BlogCategory[]> => {
  const rows = await fetchPublished("blog_categories", "sort_order", true);
  return rows ? rows.map(rowToCategory) : staticCategories;
});

export const getAllBlogPosts = cache(async (): Promise<BlogPost[]> => {
  const rows = await fetchPublished("blog_posts", "date_published", false);
  return rows ? rows.map(rowToPost) : staticPosts;
});

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return (await getAllBlogPosts()).find((p) => p.slug === slug);
}

export async function getBlogCategoryBySlug(slug: string): Promise<BlogCategory | undefined> {
  return (await getAllBlogCategories()).find((c) => c.slug === slug);
}

export async function getPostsInCategory(categorySlug: string): Promise<BlogPost[]> {
  return (await getAllBlogPosts()).filter((p) => p.category === categorySlug);
}

export async function getRecentBlogPosts(limit = 3, excludeSlug?: string): Promise<BlogPost[]> {
  return (await getAllBlogPosts())
    .filter((p) => p.slug !== excludeSlug)
    .sort((a, b) => +new Date(b.datePublished) - +new Date(a.datePublished))
    .slice(0, limit);
}
