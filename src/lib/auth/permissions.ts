import type { UserRole } from "@prisma/client";

export type AdminPermission =
  | "dashboard:view"
  | "products:manage"
  | "categories:manage"
  | "orders:manage"
  | "customers:manage"
  | "blog:manage"
  | "courses:manage"
  | "packages:manage"
  | "workshops:manage"
  | "media:manage"
  | "homepage:manage"
  | "pages:manage"
  | "messages:manage"
  | "users:manage"
  | "settings:manage"
  | "settings:sensitive";

const contentManagerPermissions: AdminPermission[] = [
  "dashboard:view",
  "products:manage",
  "categories:manage",
  "orders:manage",
  "customers:manage",
  "blog:manage",
  "courses:manage",
  "packages:manage",
  "workshops:manage",
  "media:manage",
  "homepage:manage",
  "pages:manage",
  "messages:manage",
  "settings:manage",
];

const rolePermissions: Record<UserRole, AdminPermission[]> = {
  super_admin: [
    ...contentManagerPermissions,
    "users:manage",
    "settings:sensitive",
  ],
  content_manager: contentManagerPermissions,
};

export function can(role: UserRole, permission: AdminPermission): boolean {
  return rolePermissions[role]?.includes(permission) ?? false;
}

export function assertCan(role: UserRole, permission: AdminPermission): void {
  if (!can(role, permission)) {
    throw new Error("FORBIDDEN");
  }
}
