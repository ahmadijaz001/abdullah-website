import { notFound } from "next/navigation";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { TestimonialForm } from "@/components/admin/testimonial-form";
import type { TestimonialCms } from "@/lib/cms-schemas";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createSupabaseAdmin();

  let testimonial: (TestimonialCms & { id: string }) | null = null;
  if (id !== "new") {
    const { data } = await supabase.from("testimonials").select("*").eq("id", id).single();
    if (!data) notFound();
    testimonial = data;
  }

  const { data: courses } = await supabase.from("courses").select("name").order("sort_order");

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl text-ink">
        {testimonial ? `Edit testimonial — ${testimonial.name}` : "New testimonial"}
      </h1>
      <TestimonialForm initial={testimonial} courseNames={(courses ?? []).map((c) => c.name)} />
    </div>
  );
}
