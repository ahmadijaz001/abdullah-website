import { notFound } from "next/navigation";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { CourseForm } from "@/components/admin/course-form";
import type { CourseCms } from "@/lib/cms-schemas";

export const dynamic = "force-dynamic";

export default async function AdminCourseEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createSupabaseAdmin();

  let course: (CourseCms & { id: string }) | null = null;
  if (id !== "new") {
    const { data } = await supabase.from("courses").select("*").eq("id", id).single();
    if (!data) notFound();
    course = data;
  }

  const { data: allCourses } = await supabase
    .from("courses")
    .select("slug,name")
    .order("sort_order");

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl text-ink">
        {course ? `Edit: ${course.name}` : "New course"}
      </h1>
      <CourseForm
        initial={course}
        allCourses={(allCourses ?? []).filter((c) => c.slug !== course?.slug)}
      />
    </div>
  );
}
