import { redirect } from "next/navigation";
import type { AdminPermission } from "@/lib/auth/permissions";
import { assertCan } from "@/lib/auth/permissions";
import { requireAdminSession, type SessionUser } from "@/lib/auth/session";

export async function requireAdminPermission(
  permission: AdminPermission,
): Promise<SessionUser> {
  const { session, error } = await requireAdminSession();
  if (error || !session?.user) {
    redirect("/admin/login");
  }
  if (session.user.mustChangePassword) {
    redirect("/admin/change-password");
  }
  assertCan(session.user.role, permission);
  return session.user;
}

export type ActionState = {
  error?: string;
  success?: string;
};
