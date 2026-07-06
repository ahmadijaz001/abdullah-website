import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { articleSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Khatam, SectionDivider } from "@/components/brand/khatam";
import { Section } from "@/components/ui/section";
import { ArticleContent } from "@/components/blog/article-content";
import { BlogCard } from "@/components/shared/blog-card";
import { CtaBand } from "@/components/shared/cta-band";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/data/blog";
import {
  getBlogPostBySlug,
  getBlogCategoryBySlug,
  getRecentBlogPosts,
  getAllBlogPosts,
  getCourseBySlug,
} from "@/lib/cms";

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllBlogPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return buildMetadata({ title: "Article not found", description: "" });
  return buildMetadata({
    title: post.seoTitle.replace(" | Alnahda Academy", ""),
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    image: post.image,
    type: "article",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const [category, related, relatedCourseResults] = await Promise.all([
    getBlogCategoryBySlug(post.category),
    getRecentBlogPosts(3, post.slug),
    Promise.all(post.relatedCourses.map((s) => getCourseBySlug(s))),
  ]);
  const relatedCourses = relatedCourseResults.filter(
    (c): c is NonNullable<typeof c> => Boolean(c)
  );

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.metaDescription,
          slug: post.slug,
          datePublished: post.datePublished,
          author: post.author,
          image: post.image,
        })}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-emerald-gradient">
        <Khatam opacity={0.13} scale={88} />
        <div className="container relative py-12 md:py-16">
          <div className="mb-5 [&_*]:text-ivory/70 [&_a:hover]:text-gold [&_[aria-current]]:text-ivory">
            <Breadcrumbs
              items={[
                { name: "Blog", path: "/blog" },
                ...(category
                  ? [{ name: category.name, path: `/blog/category/${category.slug}` }]
                  : []),
                { name: post.title, path: `/blog/${post.slug}` },
              ]}
            />
          </div>
          {category && (
            <Link href={`/blog/category/${category.slug}`}>
              <Badge variant="gold">{category.name}</Badge>
            </Link>
          )}
          <h1 className="mt-4 max-w-3xl font-display text-display-lg text-ivory">{post.title}</h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-ivory/75">
            <span>{post.author}</span>
            <span className="h-1 w-1 rounded-full bg-ivory/40" />
            <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
            <span className="h-1 w-1 rounded-full bg-ivory/40" />
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {post.readingMinutes} min read
            </span>
          </div>
        </div>
      </section>

      {/* Featured image */}
      <div className="container -mt-6 md:-mt-10">
        <div className="relative aspect-[16/8] overflow-hidden rounded-3xl shadow-lift">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Body + sidebar */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_300px]">
          <article>
            <ArticleContent blocks={post.content} />

            {/* Related courses — topic-cluster internal links */}
            {relatedCourses.length > 0 && (
              <div className="mt-12 rounded-2xl border border-emerald/15 bg-emerald/5 p-6">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-ink">
                  <BookOpen className="h-5 w-5 text-emerald" /> Learn this with a teacher
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Put this into practice with a certified teacher in one of these courses:
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {relatedCourses.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/courses/${c.slug}`}
                        className="inline-flex items-center gap-1 rounded-full border border-emerald/30 bg-white px-3.5 py-1.5 text-sm font-medium text-emerald transition hover:border-gold hover:bg-gold/5"
                      >
                        {c.name}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          {/* Sidebar CTA */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
              <h2 className="font-display text-lg font-semibold text-ink">
                Start with 3 free classes
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Learn the Quran one-on-one with certified teachers. No card required.
              </p>
              <Link
                href="/free-trial"
                className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-gold-gradient px-5 text-sm font-semibold text-ink shadow-gold transition hover:brightness-105"
              >
                Book free trial
              </Link>
              <Link
                href="/courses"
                className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-full border border-emerald/30 px-5 text-sm font-semibold text-emerald transition hover:bg-emerald hover:text-ivory"
              >
                Browse courses
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="section bg-ivory">
          <div className="container">
            <SectionDivider className="mb-10" />
            <h2 className="text-center font-display text-display-md text-ink">Keep reading</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
