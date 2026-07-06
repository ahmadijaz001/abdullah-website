import { notFound } from "next/navigation";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { TeacherForm } from "@/components/admin/teacher-form";
import type { TeacherCms } from "@/lib/cms-schemas";

export const dynamic = "force-dynamic";

export default async function AdminTeacherEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let teacher: (TeacherCms & { id: string }) | null = null;
  if (id !== "new") {
    const supabase = createSupabaseAdmin();
    const { data } = await supabase.from("teachers").select("*").eq("id", id).single();
    if (!data) notFound();
    teacher = data;
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl text-ink">
        {teacher ? `Edit: ${teacher.name}` : "New teacher"}
      </h1>
      <TeacherForm initial={teacher} />
    </div>
  );
}
