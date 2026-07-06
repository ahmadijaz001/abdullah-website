import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { BlogCard } from "@/components/shared/blog-card";
import { CtaBand } from "@/components/shared/cta-band";
import { Badge } from "@/components/ui/badge";
import { getAllBlogPosts, getAllBlogCategories, getRecentBlogPosts } from "@/lib/cms";

export const metadata = buildMetadata({
  title: "Blog — Quran & Islamic Learning Tips",
  description:
    "Practical articles on learning the Quran online, Tajweed, Hifz, Arabic, Islamic studies, parenting, new Muslims and Ramadan — from the Alnahda Academy team.",
  path: "/blog",
  keywords: ["Quran learning blog", "Islamic learning tips", "how to learn Quran"],
});

export const revalidate = 300;

export default async function BlogIndexPage() {
  const [blogPosts, blogCategories] = await Promise.all([
    getAllBlogPosts(),
    getAllBlogCategories(),
  ]);
  const [featured, ...rest] = await getRecentBlogPosts(blogPosts.length);

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Guidance for your learning journey"
        lead="Practical, encouraging articles on the Quran, Tajweed, Hifz, Arabic and Islamic studies — written to help you and your family grow."
        breadcrumbs={[{ name: "Blog", path: "/blog" }]}
      />

      {/* Category chips */}
      <Section className="!pb-0">
        <div className="flex flex-wrap gap-2">
          {blogCategories.map((c) => (
            <Link key={c.slug} href={`/blog/category/${c.slug}`}>
              <Badge variant="outline" className="px-3 py-1.5 hover:border-gold hover:text-emerald">
                {c.name}
              </Badge>
            </Link>
          ))}
        </div>
      </Section>

      {/* Featured + grid */}
      <Section>
        {featured && (
          <Reveal>
            <div className="mb-10">
              <BlogCard post={featured} />
            </div>
          </Reveal>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.07}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Ready to put it into practice?"
        subtitle="Reading is a great start — learning with a teacher is how it sticks. Book your free trial today."
      />
    </>
  );
}
