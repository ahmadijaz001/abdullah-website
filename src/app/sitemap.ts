import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getCourseSlugList, getAllBlogPosts, getAllBlogCategories } from "@/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const now = new Date();
  const [courseSlugs, blogPosts, blogCategories] = await Promise.all([
    getCourseSlugList(),
    getAllBlogPosts(),
    getAllBlogCategories(),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/teachers",
    "/pricing",
    "/free-trial",
    "/testimonials",
    "/blog",
    "/contact",
    "/register",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const courseRoutes = courseSlugs.map((slug) => ({
    url: `${base}/courses/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const categoryRoutes = blogCategories.map((c) => ({
    url: `${base}/blog/category/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  const postRoutes = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.datePublished),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...courseRoutes, ...categoryRoutes, ...postRoutes];
}
