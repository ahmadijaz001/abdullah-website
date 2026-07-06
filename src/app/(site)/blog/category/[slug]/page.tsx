import { notFound } from "next/navigation";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { BlogCard } from "@/components/shared/blog-card";
import { CtaBand } from "@/components/shared/cta-band";
import { Badge } from "@/components/ui/badge";
import {
  getAllBlogCategories,
  getBlogCategoryBySlug,
  getPostsInCategory,
} from "@/lib/cms";

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllBlogCategories()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getBlogCategoryBySlug(slug);
  if (!category) return buildMetadata({ title: "Category not found", description: "" });
  return buildMetadata({
    title: `${category.name} — Blog`,
    description: category.description,
    path: `/blog/category/${category.slug}`,
    keywords: [category.name, "Quran learning blog", "Islamic learning"],
  });
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getBlogCategoryBySlug(slug);
  if (!category) notFound();
  const [posts, blogCategories] = await Promise.all([
    getPostsInCategory(slug),
    getAllBlogCategories(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Blog category"
        title={category.name}
        lead={category.description}
        breadcrumbs={[
          { name: "Blog", path: "/blog" },
          { name: category.name, path: `/blog/category/${category.slug}` },
        ]}
      />

      <Section className="!pb-0">
        <div className="flex flex-wrap gap-2">
          {blogCategories.map((c) => (
            <Link key={c.slug} href={`/blog/category/${c.slug}`}>
              <Badge
                variant={c.slug === slug ? "default" : "outline"}
                className="px-3 py-1.5 hover:border-gold hover:text-emerald"
              >
                {c.name}
              </Badge>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        {posts.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.07}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">
            New articles in this category are coming soon, in shaa Allah.
          </p>
        )}
      </Section>

      <CtaBand />
    </>
  );
}
