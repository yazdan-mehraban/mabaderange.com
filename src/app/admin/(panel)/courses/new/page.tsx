import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CourseForm } from "@/components/admin/CourseForm";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";

export default async function NewCoursePage() {
  await connection();
  await requireAdminPermission("courses:manage");
  const categories = await prisma.category.findMany({
    where: { type: "course" },
    orderBy: { name: "asc" },
  });
  return (
    <div>
      <AdminPageHeader title="دوره جدید" />
      <CourseForm categories={categories} />
    </div>
  );
}
