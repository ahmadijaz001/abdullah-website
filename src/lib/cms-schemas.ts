import { z } from "zod";

/**
 * Zod schemas validating everything the admin panel saves.
 * Shapes mirror the DB tables (snake_case) in /supabase/cms-schema.sql.
 */

const slug = z
  .string()
  .min(2, "Slug is required.")
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only.");

const status = z.enum(["draft", "published"]);
const stringList = z.array(z.string().trim().min(1)).default([]);

export const courseCmsSchema = z.object({
  id: z.string().uuid().optional(),
  slug,
  name: z.string().min(2, "Name is required.").max(120),
  short_name: z.string().min(2, "Short name is required.").max(80),
  category: z.enum(["Quran", "Arabic", "Islamic Studies", "Programs"]),
  level: z.string().min(2, "Level is required.").max(60),
  duration: z.string().min(2, "Duration is required.").max(80),
  price_plan_id: z.enum(["starter", "standard", "plus", "intensive", "hifz"]),
  tagline: z.string().min(2, "Tagline is required.").max(200),
  seo_title: z.string().min(2, "SEO title is required.").max(160),
  meta_description: z.string().min(2, "Meta description is required.").max(320),
  keywords: stringList,
  image: z.string().default(""),
  image_alt: z.string().default(""),
  overview: stringList,
  who_for: stringList,
  benefits: stringList,
  outcomes: stringList,
  faqs: z.array(z.object({ q: z.string().min(1), a: z.string().min(1) })).default([]),
  related: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  status,
  sort_order: z.coerce.number().int().default(0),
});

export const teacherCmsSchema = z.object({
  id: z.string().uuid().optional(),
  slug,
  name: z.string().min(2, "Name is required.").max(120),
  gender: z.enum(["male", "female"]),
  title: z.string().min(2, "Title is required.").max(160),
  country: z.string().min(2, "Country is required.").max(80),
  languages: stringList,
  specialties: stringList,
  credentials: stringList,
  experience_years: z.coerce.number().int().min(0).max(80),
  bio: z.string().min(2, "Bio is required.").max(2000),
  image: z.string().default(""),
  featured: z.boolean().default(false),
  status,
  sort_order: z.coerce.number().int().default(0),
});

export const testimonialCmsSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(2, "Name is required.").max(120),
  role: z.string().max(120).default(""),
  location: z.string().max(120).default(""),
  rating: z.coerce.number().int().min(1).max(5),
  body: z.string().min(2, "Testimonial text is required.").max(2000),
  course: z.string().max(120).optional().nullable(),
  status,
  sort_order: z.coerce.number().int().default(0),
});

export const blogCategoryCmsSchema = z.object({
  id: z.string().uuid().optional(),
  slug,
  name: z.string().min(2, "Name is required.").max(120),
  description: z.string().max(400).default(""),
  sort_order: z.coerce.number().int().default(0),
});

export const contentBlockSchema = z.union([
  z.object({ h2: z.string().min(1) }),
  z.object({ p: z.string().min(1) }),
  z.object({ ul: z.array(z.string().min(1)).min(1) }),
]);

export const blogPostCmsSchema = z.object({
  id: z.string().uuid().optional(),
  slug,
  title: z.string().min(2, "Title is required.").max(200),
  category_slug: z.string().min(1, "Pick a category."),
  excerpt: z.string().min(2, "Excerpt is required.").max(500),
  seo_title: z.string().max(200).default(""),
  meta_description: z.string().max(320).default(""),
  keywords: stringList,
  image: z.string().min(1, "A featured image is required."),
  image_alt: z.string().default(""),
  author: z.string().min(2, "Author is required.").max(120),
  date_published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD."),
  reading_minutes: z.coerce.number().int().min(1).max(90),
  related_courses: z.array(z.string()).default([]),
  content: z.array(contentBlockSchema).min(1, "Add at least one content block."),
  status,
});

export const contactSettingsSchema = z.object({
  whatsappNumber: z
    .string()
    .trim()
    .regex(/^\d{7,15}$/, "Digits only, international format — e.g. 923120045566."),
  whatsappDefaultMessage: z.string().trim().min(5, "Message is too short.").max(500),
  phoneDisplay: z.string().trim().min(6, "Phone is required.").max(30),
  email: z.string().trim().email("Enter a valid email."),
  adminEmail: z.string().trim().email("Enter a valid email."),
  hours: z.string().trim().max(120).default(""),
  addressLine1: z.string().trim().max(160).default(""),
});

export const leadUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "contacted", "trial_booked", "enrolled", "closed"]),
  notes: z.string().max(4000).default(""),
});

export type CourseCms = z.infer<typeof courseCmsSchema>;
export type TeacherCms = z.infer<typeof teacherCmsSchema>;
export type TestimonialCms = z.infer<typeof testimonialCmsSchema>;
export type BlogCategoryCms = z.infer<typeof blogCategoryCmsSchema>;
export type BlogPostCms = z.infer<typeof blogPostCmsSchema>;
