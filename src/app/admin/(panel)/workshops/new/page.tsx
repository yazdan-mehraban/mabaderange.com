import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { WorkshopForm } from "@/components/admin/WorkshopForm";
import { requireAdminPermission } from "@/lib/auth/guard";

export default async function NewWorkshopPage() {
  await connection();
  await requireAdminPermission("workshops:manage");
  return (
    <div>
      <AdminPageHeader title="کارگاه جدید" />
      <WorkshopForm />
    </div>
  );
}
