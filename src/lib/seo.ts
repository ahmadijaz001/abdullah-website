import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/**
 * Centralised metadata builder. Every page calls this so canonical URLs,
 * Open Graph and Twitter cards stay consistent across the site.
 */
export function buildMetadata({
  title,
  description,
  path = "/",
  keywords,
  image,
  type = "website",
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const fullTitle =
    title === siteConfig.name ? title : `${title} | ${siteConfig.name}`;
  // When a page supplies its own image use it; otherwise fall back to the
  // site-wide generated opengraph-image (auto-applied by Next when omitted).
  const images = image
    ? [{ url: image, width: 1200, height: 630, alt: fullTitle }]
    : undefined;

  return {
    title: fullTitle,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(images ? { images: [image!] } : {}),
    },
  };
}
