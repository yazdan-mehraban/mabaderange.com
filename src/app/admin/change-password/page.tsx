import { connection } from "next/server";
import { redirect } from "next/navigation";
import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";
import { getAdminSession } from "@/lib/auth/session";

export const instant = false;

export default async function ChangePasswordPage() {
  await connection();
  const session = await getAdminSession();
  if (!session.user) {
    redirect("/admin/login");
  }

  return <ChangePasswordForm />;
}
