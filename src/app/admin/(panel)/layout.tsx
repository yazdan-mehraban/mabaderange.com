import { connection } from "next/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AdminMobileNav } from "@/components/admin/AdminMobileNav";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { getAdminSession } from "@/lib/auth/session";

export const instant = false;

async function AdminPanelShell({ children }: { children: React.ReactNode }) {
  await connection();
  const session = await getAdminSession();

  if (!session.user) {
    redirect("/admin/login");
  }
  if (session.user.mustChangePassword) {
    redirect("/admin/change-password");
  }

  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:block">
        <AdminSidebar role={session.user.role} displayName={session.user.displayName} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-3 border-b border-border bg-surface/80 px-4 py-3 lg:hidden">
          <div>
            <p className="font-bold text-turquoise">معبد رنگ — مدیریت</p>
            <p className="text-sm text-muted">{session.user.displayName}</p>
          </div>
          <AdminMobileNav role={session.user.role} displayName={session.user.displayName} />
        </header>
        <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-muted">
          در حال بارگذاری پنل...
        </div>
      }
    >
      <AdminPanelShell>{children}</AdminPanelShell>
    </Suspense>
  );
}
