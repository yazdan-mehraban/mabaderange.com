import { notFound } from "next/navigation";
import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { PackageForm } from "@/components/admin/PackageForm";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { deletePackageAction } from "@/server/actions/settings";

export default async function EditPackagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  await requireAdminPermission("packages:manage");
  const { id } = await params;
  const [pkg, categories, courses] = await Promise.all([
    prisma.educationPackage.findUnique({ where: { id }, include: { courses: true } }),
    prisma.category.findMany({ where: { type: "package" }, orderBy: { name: "asc" } }),
    prisma.course.findMany({ orderBy: { title: "asc" } }),
  ]);
  if (!pkg) notFound();
  return (
    <div className="space-y-6">
      <AdminPageHeader title="ویرایش پکیج" description={pkg.title} />
      <PackageForm pkg={pkg} categories={categories} courses={courses} />
      <form action={deletePackageAction}>
        <input type="hidden" name="id" value={pkg.id} />
        <ConfirmSubmit message="حذف پکیج؟" type="submit" className="btn btn-ghost text-terracotta">
          حذف پکیج
        </ConfirmSubmit>
      </form>
    </div>
  );
}
