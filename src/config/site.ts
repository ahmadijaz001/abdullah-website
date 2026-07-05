/**
 * Alnahda Academy — central site config.
 * ───────────────────────────────────────────────────────────────────────────
 * OWNER: This file plus the others in /src/config are the ones you edit.
 * No code knowledge required — change the values, redeploy.
 */

export const siteConfig = {
  name: "Alnahda Academy",
  legalName: "Alnahda Academy",
  tagline: "Learn Quran & Islamic Knowledge From Certified Teachers Worldwide",
  description:
    "Alnahda Academy is a premium online Islamic academy offering one-on-one Quran and Islamic studies with certified male and female teachers. Book 3 free trial classes for kids, adults, sisters, reverts and families.",

  // Production domain (used for canonical URLs, sitemap, Open Graph).
  // Must include https and no trailing slash.
  url: "https://alnahdaacademy.com",

  // Social preview image. By default a branded Open Graph image is generated
  // automatically at app/opengraph-image.tsx (no asset needed). This field is
  // kept for reference if you'd rather point to a static /og.jpg in /public.
  ogImage: "/og.jpg",

  // Locale advertised to search engines / Open Graph.
  locale: "en_US",

  social: {
    facebook: "https://facebook.com/alnahdaacademy", // TODO(owner)
    instagram: "https://instagram.com/alnahdaacademy", // TODO(owner)
    youtube: "https://youtube.com/@alnahdaacademy", // TODO(owner)
    x: "https://x.com/alnahdaacademy", // TODO(owner)
    tiktok: "https://tiktok.com/@alnahdaacademy", // TODO(owner)
  },
} as const;

export type SiteConfig = typeof siteConfig;
