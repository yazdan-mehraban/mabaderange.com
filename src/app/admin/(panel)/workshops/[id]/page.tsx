import { notFound } from "next/navigation";
import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { WorkshopForm } from "@/components/admin/WorkshopForm";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { deleteWorkshopAction } from "@/server/actions/workshops";

export default async function EditWorkshopPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  await requireAdminPermission("workshops:manage");
  const { id } = await params;
  const workshop = await prisma.workshop.findUnique({ where: { id } });
  if (!workshop) notFound();
  return (
    <div className="space-y-6">
      <AdminPageHeader title="ویرایش کارگاه" description={workshop.title} />
      <WorkshopForm workshop={workshop} />
      <form action={deleteWorkshopAction}>
        <input type="hidden" name="id" value={workshop.id} />
        <ConfirmSubmit message="حذف کارگاه؟" type="submit" className="btn btn-ghost text-terracotta">
          حذف کارگاه
        </ConfirmSubmit>
      </form>
    </div>
  );
}
