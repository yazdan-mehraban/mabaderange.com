import { notFound } from "next/navigation";
import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { CourseForm } from "@/components/admin/CourseForm";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { deleteCourseAction } from "@/server/actions/courses";

export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  await requireAdminPermission("courses:manage");
  const { id } = await params;
  const [course, categories] = await Promise.all([
    prisma.course.findUnique({ where: { id } }),
    prisma.category.findMany({ where: { type: "course" }, orderBy: { name: "asc" } }),
  ]);
  if (!course) notFound();
  return (
    <div className="space-y-6">
      <AdminPageHeader title="ویرایش دوره" description={course.title} />
      <CourseForm course={course} categories={categories} />
      <form action={deleteCourseAction}>
        <input type="hidden" name="id" value={course.id} />
        <ConfirmSubmit message="حذف دوره؟" type="submit" className="btn btn-ghost text-terracotta">
          حذف دوره
        </ConfirmSubmit>
      </form>
    </div>
  );
}
