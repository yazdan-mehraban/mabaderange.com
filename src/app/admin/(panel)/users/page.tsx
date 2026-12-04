import { connection } from "next/server";
import { redirect } from "next/navigation";
import { UserRole } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { roleLabels } from "@/lib/admin/labels";
import { can } from "@/lib/auth/permissions";
import { getAdminSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { createUserAction, updateUserAction } from "@/server/actions/settings";

export const instant = false;

const roles = Object.values(UserRole);

export default async function AdminUsersPage() {
  await connection();
  const session = await getAdminSession();
  if (!session.user || !can(session.user.role, "users:manage")) {
    redirect("/admin");
  }

  const users = await prisma.user.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <div className="space-y-10">
      <AdminPageHeader title="کاربران" description="مدیریت دسترسی‌های پنل — فقط مدیر ارشد" />
      <section className="rounded-[1.2rem] border border-border bg-surface p-5">
        <h2 className="mb-4 text-lg font-bold">کاربر جدید</h2>
        <ActionForm action={createUserAction} submitLabel="ایجاد کاربر">
          <div className="grid gap-4 md:grid-cols-2">
            <input name="username" required placeholder="نام کاربری" className="field" dir="ltr" />
            <input name="displayName" required placeholder="نام نمایشی" className="field" />
            <select name="role" className="field" defaultValue="content_manager">
              {roles.map((role) => (
                <option key={role} value={role}>
                  {roleLabels[role]}
                </option>
              ))}
            </select>
            <input
              name="password"
              type="password"
              required
              minLength={12}
              placeholder="رمز اولیه"
              className="field"
              dir="ltr"
            />
          </div>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" name="isActive" defaultChecked />
            فعال
          </label>
        </ActionForm>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold">کاربران موجود</h2>
        {users.map((user) => (
          <div key={user.id} className="rounded-[1.2rem] border border-border bg-surface p-5">
            <ActionForm action={updateUserAction} submitLabel="ذخیره کاربر">
              <input type="hidden" name="id" value={user.id} />
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="mb-1 text-sm text-muted">نام کاربری</p>
                  <p className="font-semibold" dir="ltr">
                    {user.username}
                  </p>
                </div>
                <input
                  name="displayName"
                  required
                  defaultValue={user.displayName}
                  className="field"
                />
                <select name="role" className="field" defaultValue={user.role}>
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {roleLabels[role]}
                    </option>
                  ))}
                </select>
                <input
                  name="password"
                  type="password"
                  minLength={12}
                  placeholder="رمز جدید (اختیاری)"
                  className="field"
                  dir="ltr"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" name="isActive" defaultChecked={user.isActive} />
                فعال
              </label>
            </ActionForm>
          </div>
        ))}
      </section>
    </div>
  );
}
