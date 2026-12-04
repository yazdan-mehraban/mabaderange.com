import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { PackageForm } from "@/components/admin/PackageForm";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";

export default async function NewPackagePage() {
  await connection();
  await requireAdminPermission("packages:manage");
  const [categories, courses] = await Promise.all([
    prisma.category.findMany({ where: { type: "package" }, orderBy: { name: "asc" } }),
    prisma.course.findMany({ orderBy: { title: "asc" } }),
  ]);
  return (
    <div>
      <AdminPageHeader title="پکیج جدید" />
      <PackageForm categories={categories} courses={courses} />
    </div>
  );
}
