"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { UserRole } from "@prisma/client";
import { z } from "zod";
import { writeAuditLog } from "@/lib/auth/audit";
import { hashPassword, isStrongPassword } from "@/lib/auth/password";
import { requireAdminPermission, type ActionState } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/slug";
import { PublishStatus } from "@prisma/client";

const siteSettingsSchema = z.object({
  titleFa: z.string().trim().min(2).max(120),
  titleEn: z.string().trim().max(120).optional(),
  tagline: z.string().trim().max(300).optional(),
  description: z.string().trim().max(1000).optional(),
  email: z.string().trim().max(200).optional(),
  phone: z.string().trim().max(50).optional(),
  address: z.string().trim().max(500).optional(),
  instagram: z.string().trim().max(200).optional(),
  telegram: z.string().trim().max(200).optional(),
});

const homepageSchema = z.object({
  heroTitle: z.string().trim().min(2).max(200),
  heroDescription: z.string().trim().max(1000).optional(),
  heroImage: z.string().trim().max(500).optional(),
});

export async function updateSiteSettingsAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("settings:manage");
  const parsed = siteSettingsSchema.safeParse({
    titleFa: formData.get("titleFa"),
    titleEn: String(formData.get("titleEn") || "") || undefined,
    tagline: String(formData.get("tagline") || "") || undefined,
    description: String(formData.get("description") || "") || undefined,
    email: String(formData.get("email") || "") || undefined,
    phone: String(formData.get("phone") || "") || undefined,
    address: String(formData.get("address") || "") || undefined,
    instagram: String(formData.get("instagram") || "") || undefined,
    telegram: String(formData.get("telegram") || "") || undefined,
  });
  if (!parsed.success) return { error: "تنظیمات نامعتبر است." };

  await prisma.siteSetting.upsert({
    where: { key: "site" },
    update: { value: parsed.data },
    create: { key: "site", value: parsed.data },
  });

  await writeAuditLog({
    userId: user.id,
    action: "settings.site.update",
    entityType: "SiteSetting",
    entityId: "site",
  });

  revalidatePath("/admin/settings");
  revalidatePath("/");
  return { success: "تنظیمات ذخیره شد." };
}

export async function updateHomepageAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("homepage:manage");
  const parsed = homepageSchema.safeParse({
    heroTitle: formData.get("heroTitle"),
    heroDescription: String(formData.get("heroDescription") || "") || undefined,
    heroImage: String(formData.get("heroImage") || "") || undefined,
  });
  if (!parsed.success) return { error: "محتوای صفحه اصلی نامعتبر است." };

  await prisma.siteSetting.upsert({
    where: { key: "homepage" },
    update: { value: parsed.data },
    create: { key: "homepage", value: parsed.data },
  });

  await writeAuditLog({
    userId: user.id,
    action: "settings.homepage.update",
    entityType: "SiteSetting",
    entityId: "homepage",
  });

  revalidatePath("/admin/homepage");
  revalidatePath("/");
  return { success: "صفحه اصلی ذخیره شد." };
}

const packageSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: z.string().trim().max(120).optional(),
  description: z.string().trim().max(20000).optional(),
  thumbnailUrl: z.string().trim().max(500).optional(),
  status: z.nativeEnum(PublishStatus),
  priceToman: z.coerce.number().int().nonnegative().nullable().optional(),
  salePriceToman: z.coerce.number().int().nonnegative().nullable().optional(),
  isFeatured: z.coerce.boolean().default(false),
  categoryId: z.string().optional(),
  courseIds: z.array(z.string()).default([]),
});

function emptyToNull(value?: string | null) {
  const v = value?.trim();
  return v ? v : null;
}

function parseOptionalInt(formData: FormData, key: string) {
  const raw = String(formData.get(key) ?? "").trim();
  if (!raw) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? Math.trunc(n) : null;
}

export async function createPackageAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("packages:manage");
  const courseIds = formData.getAll("courseIds").map(String).filter(Boolean);
  const parsed = packageSchema.safeParse({
    title: formData.get("title"),
    slug: String(formData.get("slug") || "").trim() || undefined,
    description: String(formData.get("description") || "") || undefined,
    thumbnailUrl: String(formData.get("thumbnailUrl") || "") || undefined,
    status: formData.get("status") || "draft",
    priceToman: parseOptionalInt(formData, "priceToman"),
    salePriceToman: parseOptionalInt(formData, "salePriceToman"),
    isFeatured: formData.get("isFeatured") === "on",
    categoryId: String(formData.get("categoryId") || "") || undefined,
    courseIds,
  });
  if (!parsed.success) return { error: "اطلاعات پکیج نامعتبر است." };

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  if (await prisma.educationPackage.findUnique({ where: { slug } })) {
    return { error: "این نامک قبلاً استفاده شده است." };
  }

  const pkg = await prisma.educationPackage.create({
    data: {
      title: data.title,
      slug,
      description: emptyToNull(data.description),
      thumbnailUrl: emptyToNull(data.thumbnailUrl),
      status: data.status,
      priceToman: data.priceToman,
      salePriceToman: data.salePriceToman,
      isFeatured: data.isFeatured,
      categoryId: emptyToNull(data.categoryId),
      courses: {
        create: data.courseIds.map((courseId) => ({ courseId })),
      },
    },
  });

  await writeAuditLog({
    userId: user.id,
    action: "package.create",
    entityType: "EducationPackage",
    entityId: pkg.id,
  });

  revalidatePath("/admin/packages");
  redirect(`/admin/packages/${pkg.id}`);
}

export async function updatePackageAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("packages:manage");
  const id = String(formData.get("id") || "");
  if (!id) return { error: "شناسه پکیج نامعتبر است." };

  const courseIds = formData.getAll("courseIds").map(String).filter(Boolean);
  const parsed = packageSchema.safeParse({
    title: formData.get("title"),
    slug: String(formData.get("slug") || "").trim() || undefined,
    description: String(formData.get("description") || "") || undefined,
    thumbnailUrl: String(formData.get("thumbnailUrl") || "") || undefined,
    status: formData.get("status") || "draft",
    priceToman: parseOptionalInt(formData, "priceToman"),
    salePriceToman: parseOptionalInt(formData, "salePriceToman"),
    isFeatured: formData.get("isFeatured") === "on",
    categoryId: String(formData.get("categoryId") || "") || undefined,
    courseIds,
  });
  if (!parsed.success) return { error: "اطلاعات پکیج نامعتبر است." };

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  const conflict = await prisma.educationPackage.findFirst({
    where: { slug, NOT: { id } },
  });
  if (conflict) return { error: "این نامک قبلاً استفاده شده است." };

  await prisma.$transaction([
    prisma.packageCourse.deleteMany({ where: { packageId: id } }),
    prisma.educationPackage.update({
      where: { id },
      data: {
        title: data.title,
        slug,
        description: emptyToNull(data.description),
        thumbnailUrl: emptyToNull(data.thumbnailUrl),
        status: data.status,
        priceToman: data.priceToman,
        salePriceToman: data.salePriceToman,
        isFeatured: data.isFeatured,
        categoryId: emptyToNull(data.categoryId),
        courses: {
          create: data.courseIds.map((courseId) => ({ courseId })),
        },
      },
    }),
  ]);

  await writeAuditLog({
    userId: user.id,
    action: "package.update",
    entityType: "EducationPackage",
    entityId: id,
  });

  revalidatePath("/admin/packages");
  revalidatePath(`/admin/packages/${id}`);
  return { success: "پکیج ذخیره شد." };
}

export async function deletePackageAction(formData: FormData): Promise<void> {
  const user = await requireAdminPermission("packages:manage");
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.educationPackage.delete({ where: { id } });
  await writeAuditLog({
    userId: user.id,
    action: "package.delete",
    entityType: "EducationPackage",
    entityId: id,
  });
  revalidatePath("/admin/packages");
  redirect("/admin/packages");
}

const userSchema = z.object({
  username: z.string().trim().min(2).max(64),
  displayName: z.string().trim().min(2).max(120),
  role: z.nativeEnum(UserRole),
  password: z.string().min(12).max(200),
  isActive: z.coerce.boolean().default(true),
});

export async function createUserAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const actor = await requireAdminPermission("users:manage");
  const parsed = userSchema.safeParse({
    username: formData.get("username"),
    displayName: formData.get("displayName"),
    role: formData.get("role"),
    password: formData.get("password"),
    isActive: formData.get("isActive") === "on",
  });
  if (!parsed.success) return { error: "اطلاعات کاربر نامعتبر است." };
  if (!isStrongPassword(parsed.data.password)) {
    return { error: "رمز باید حداقل ۱۲ نویسه و شامل حرف و عدد باشد." };
  }

  const existing = await prisma.user.findUnique({
    where: { username: parsed.data.username },
  });
  if (existing) return { error: "این نام کاربری قبلاً وجود دارد." };

  const passwordHash = await hashPassword(parsed.data.password);
  const created = await prisma.user.create({
    data: {
      username: parsed.data.username,
      displayName: parsed.data.displayName,
      role: parsed.data.role,
      passwordHash,
      isActive: parsed.data.isActive,
      mustChangePassword: true,
    },
  });

  await writeAuditLog({
    userId: actor.id,
    action: "user.create",
    entityType: "User",
    entityId: created.id,
  });

  revalidatePath("/admin/users");
  return { success: "کاربر ایجاد شد." };
}

export async function updateUserAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const actor = await requireAdminPermission("users:manage");
  const id = String(formData.get("id") || "");
  if (!id) return { error: "شناسه کاربر نامعتبر است." };

  const displayName = String(formData.get("displayName") || "").trim();
  const role = String(formData.get("role") || "") as UserRole;
  const isActive = formData.get("isActive") === "on";
  const password = String(formData.get("password") || "");

  if (displayName.length < 2 || !Object.values(UserRole).includes(role)) {
    return { error: "اطلاعات کاربر نامعتبر است." };
  }

  const data: {
    displayName: string;
    role: UserRole;
    isActive: boolean;
    passwordHash?: string;
    mustChangePassword?: boolean;
  } = { displayName, role, isActive };

  if (password) {
    if (!isStrongPassword(password)) {
      return { error: "رمز باید حداقل ۱۲ نویسه و شامل حرف و عدد باشد." };
    }
    data.passwordHash = await hashPassword(password);
    data.mustChangePassword = true;
  }

  await prisma.user.update({ where: { id }, data });
  await writeAuditLog({
    userId: actor.id,
    action: "user.update",
    entityType: "User",
    entityId: id,
  });

  revalidatePath("/admin/users");
  return { success: "کاربر به‌روزرسانی شد." };
}
