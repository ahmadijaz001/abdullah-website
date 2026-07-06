/**
 * One-time content migration: copies the static content from /src/data/*.ts
 * into the Supabase CMS tables so everything becomes editable in /admin.
 *
 *   1. Run supabase/schema.sql + supabase/cms-schema.sql in the Supabase SQL editor.
 *   2. node scripts/migrate-content.mjs
 *
 * Requires Node 23+ (imports the .ts data files via native type stripping).
 * Idempotent and non-destructive: rows whose slug already exists are skipped,
 * so re-running never overwrites edits made in the admin panel.
 */

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// ── Env (.env.local or process env) ─────────────────────────────────────────
function loadEnvLocal() {
  const file = join(root, ".env.local");
  if (!existsSync(file)) return {};
  const env = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !line.trim().startsWith("#")) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return env;
}

const env = { ...loadEnvLocal(), ...process.env };
const SUPABASE_URL = env.SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error("✗ Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local first.");
  process.exit(1);
}

// ── Static content (imported straight from the site's data files) ───────────
const { courses } = await import("../src/data/courses.ts");
const { teachers } = await import("../src/data/teachers.ts");
const { blogCategories, blogPosts } = await import("../src/data/blog.ts");
const { testimonials } = await import("../src/data/testimonials.ts");

// ── REST helpers ─────────────────────────────────────────────────────────────
const headers = {
  apikey: SERVICE_KEY,
  Authorization: `Bearer ${SERVICE_KEY}`,
  "Content-Type": "application/json",
};

async function insertIgnoringDuplicates(table, rows, conflictColumn) {
  const url = new URL(`${SUPABASE_URL}/rest/v1/${table}`);
  if (conflictColumn) url.searchParams.set("on_conflict", conflictColumn);
  const res = await fetch(url, {
    method: "POST",
    headers: {
      ...headers,
      Prefer: conflictColumn
        ? "resolution=ignore-duplicates,return=minimal"
        : "return=minimal",
    },
    body: JSON.stringify(rows),
  });
  if (!res.ok) {
    const body = await res.text();
    if (body.includes("PGRST205")) {
      throw new Error(
        `Table "${table}" doesn't exist yet. Open the Supabase dashboard → SQL editor and run supabase/cms-schema.sql first, then re-run this script.`
      );
    }
    throw new Error(`${table}: ${res.status} ${body.slice(0, 300)}`);
  }
}

async function tableCount(table) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=id&limit=1`, {
    headers: { ...headers, Prefer: "count=exact" },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(
      `Cannot read "${table}" (${res.status}). Did you run supabase/cms-schema.sql in the SQL editor?\n${body.slice(0, 300)}`
    );
  }
  return Number(res.headers.get("content-range")?.split("/")[1] ?? 0);
}

// ── Mappers (camelCase TS → snake_case DB) ───────────────────────────────────
const courseRows = courses.map((c, i) => ({
  slug: c.slug,
  name: c.name,
  short_name: c.shortName,
  category: c.category,
  level: c.level,
  duration: c.duration,
  price_plan_id: c.pricePlanId,
  tagline: c.tagline,
  seo_title: c.seoTitle,
  meta_description: c.metaDescription,
  keywords: c.keywords,
  image: c.image,
  image_alt: c.imageAlt,
  overview: c.overview,
  who_for: c.whoFor,
  benefits: c.benefits,
  outcomes: c.outcomes,
  faqs: c.faqs,
  related: c.related,
  featured: c.featured ?? false,
  status: "published",
  sort_order: i,
}));

const teacherRows = teachers.map((t, i) => ({
  slug: t.slug,
  name: t.name,
  gender: t.gender,
  title: t.title,
  country: t.country,
  languages: t.languages,
  specialties: t.specialties,
  credentials: t.credentials,
  experience_years: t.experienceYears,
  bio: t.bio,
  image: t.image,
  featured: t.featured ?? false,
  status: "published",
  sort_order: i,
}));

const categoryRows = blogCategories.map((c, i) => ({
  slug: c.slug,
  name: c.name,
  description: c.description,
  sort_order: i,
}));

const postRows = blogPosts.map((p) => ({
  slug: p.slug,
  title: p.title,
  category_slug: p.category,
  excerpt: p.excerpt,
  seo_title: p.seoTitle,
  meta_description: p.metaDescription,
  keywords: p.keywords,
  image: p.image,
  image_alt: p.imageAlt,
  author: p.author,
  date_published: p.datePublished,
  reading_minutes: p.readingMinutes,
  related_courses: p.relatedCourses,
  content: p.content,
  status: "published",
}));

const testimonialRows = testimonials.map((t, i) => ({
  name: t.name,
  role: t.role,
  location: t.location,
  rating: t.rating,
  body: t.body,
  course: t.course ?? null,
  status: "published",
  sort_order: i,
}));

// ── Run ──────────────────────────────────────────────────────────────────────
try {
  console.log(`Seeding CMS content into ${SUPABASE_URL} …\n`);

  await insertIgnoringDuplicates("courses", courseRows, "slug");
  console.log(`✓ courses          (${courseRows.length} seeded, existing slugs kept)`);

  await insertIgnoringDuplicates("teachers", teacherRows, "slug");
  console.log(`✓ teachers         (${teacherRows.length} seeded, existing slugs kept)`);

  await insertIgnoringDuplicates("blog_categories", categoryRows, "slug");
  console.log(`✓ blog_categories  (${categoryRows.length} seeded, existing slugs kept)`);

  await insertIgnoringDuplicates("blog_posts", postRows, "slug");
  console.log(`✓ blog_posts       (${postRows.length} seeded, existing slugs kept)`);

  // Testimonials have no natural unique key — only seed into an empty table.
  const existing = await tableCount("testimonials");
  if (existing === 0) {
    await insertIgnoringDuplicates("testimonials", testimonialRows);
    console.log(`✓ testimonials     (${testimonialRows.length} seeded)`);
  } else {
    console.log(`• testimonials     (skipped — table already has ${existing} rows)`);
  }

  console.log("\nDone. Open /admin to manage everything.");
} catch (err) {
  console.error(`\n✗ ${err.message}`);
  process.exit(1);
}
