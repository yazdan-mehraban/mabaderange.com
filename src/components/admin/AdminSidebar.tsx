"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Boxes,
  FileText,
  Home,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Package,
  Settings,
  ShoppingBag,
  Tags,
  Users,
  Warehouse,
} from "lucide-react";
import type { UserRole } from "@prisma/client";
import { BrandWordmark } from "@/components/brand/BrandWordmark";
import { can, type AdminPermission } from "@/lib/auth/permissions";
import { logoutAction } from "@/server/actions/auth";

type NavItem = {
  href: string;
  label: string;
  icon: typeof Home;
  permission: AdminPermission;
};

const navItems: NavItem[] = [
  { href: "/admin", label: "داشبورد", icon: LayoutDashboard, permission: "dashboard:view" },
  { href: "/admin/products", label: "محصولات", icon: ShoppingBag, permission: "products:manage" },
  { href: "/admin/categories", label: "دسته‌ها و برچسب‌ها", icon: Tags, permission: "categories:manage" },
  { href: "/admin/orders", label: "سفارش‌ها", icon: Package, permission: "orders:manage" },
  { href: "/admin/customers", label: "مشتریان", icon: Users, permission: "customers:manage" },
  { href: "/admin/blog", label: "وبلاگ", icon: FileText, permission: "blog:manage" },
  { href: "/admin/courses", label: "دوره‌ها", icon: BookOpen, permission: "courses:manage" },
  { href: "/admin/packages", label: "پکیج‌های آموزشی", icon: Boxes, permission: "packages:manage" },
  { href: "/admin/workshops", label: "کارگاه‌ها", icon: Warehouse, permission: "workshops:manage" },
  { href: "/admin/media", label: "رسانه", icon: ImageIcon, permission: "media:manage" },
  { href: "/admin/homepage", label: "محتوای صفحه اصلی", icon: Home, permission: "homepage:manage" },
  { href: "/admin/messages", label: "پیام‌ها", icon: Mail, permission: "messages:manage" },
  { href: "/admin/users", label: "کاربران", icon: Users, permission: "users:manage" },
  { href: "/admin/settings", label: "تنظیمات", icon: Settings, permission: "settings:manage" },
];

export function AdminSidebar({
  role,
  displayName,
}: {
  role: UserRole;
  displayName: string;
}) {
  const pathname = usePathname();
  const items = navItems.filter((item) => can(role, item.permission));

  return (
    <aside className="flex h-full w-72 flex-col border-e border-border bg-[#efe9dc]/70">
      <div className="border-b border-border px-5 py-5">
        <BrandWordmark href="/admin" size="md" />
        <p className="mt-2 text-xs text-muted">پنل مدیریت</p>
        <p className="mt-3 text-sm font-semibold">{displayName}</p>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="منوی مدیریت">
        {items.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                active
                  ? "bg-turquoise text-white"
                  : "text-charcoal hover:bg-beige/50"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <form action={logoutAction} className="border-t border-border p-3">
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-charcoal hover:bg-beige/50"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          خروج
        </button>
      </form>
    </aside>
  );
}
