/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Placeholder royalty-free imagery source. TODO(owner): replace with your
      // own image host / Vercel Blob and remove unused patterns before launch.
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      // Supabase Storage (CMS "media" bucket uploads).
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
};

export default nextConfig;
