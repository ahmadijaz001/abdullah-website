import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { courseSlugs } from "@/data/courses";
import { blogSlugs, blogCategories, blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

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

  const postRoutes = blogSlugs.map((slug) => {
    const post = blogPosts.find((p) => p.slug === slug);
    return {
      url: `${base}/blog/${slug}`,
      lastModified: post ? new Date(post.datePublished) : now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    };
  });

  return [...staticRoutes, ...courseRoutes, ...categoryRoutes, ...postRoutes];
}
