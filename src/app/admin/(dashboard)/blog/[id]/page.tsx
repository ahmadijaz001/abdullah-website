import { notFound } from "next/navigation";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { PostForm } from "@/components/admin/post-form";
import type { BlogPostCms } from "@/lib/cms-schemas";

export const dynamic = "force-dynamic";

export default async function AdminBlogEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createSupabaseAdmin();

  let post: (BlogPostCms & { id: string }) | null = null;
  if (id !== "new") {
    const { data } = await supabase.from("blog_posts").select("*").eq("id", id).single();
    if (!data) notFound();
    post = data;
  }

  const [{ data: categories }, { data: courses }] = await Promise.all([
    supabase.from("blog_categories").select("slug,name").order("sort_order"),
    supabase.from("courses").select("slug,name").order("sort_order"),
  ]);

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl text-ink">
        {post ? `Edit: ${post.title}` : "New post"}
      </h1>
      <PostForm initial={post} categories={categories ?? []} courses={courses ?? []} />
    </div>
  );
}
