"use server";

import { revalidatePath } from "next/cache";
import { CategoryType } from "@prisma/client";
import { z } from "zod";
import { writeAuditLog } from "@/lib/auth/audit";
import { requireAdminPermission, type ActionState } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/slug";

const categorySchema = z.object({
  type: z.nativeEnum(CategoryType),
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().max(120).optional(),
  description: z.string().trim().max(2000).optional(),
});

const tagSchema = z.object({
  type: z.nativeEnum(CategoryType),
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().max(120).optional(),
});

export async function createCategoryAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("categories:manage");
  const parsed = categorySchema.safeParse({
    type: formData.get("type"),
    name: formData.get("name"),
    slug: String(formData.get("slug") || "").trim() || undefined,
    description: String(formData.get("description") || "") || undefined,
  });
  if (!parsed.success) return { error: "اطلاعات دسته نامعتبر است." };

  const slug = slugify(parsed.data.slug || parsed.data.name);
  try {
    const category = await prisma.category.create({
      data: {
        type: parsed.data.type,
        name: parsed.data.name,
        slug,
        description: parsed.data.description?.trim() || null,
      },
    });
    await writeAuditLog({
      userId: user.id,
      action: "category.create",
      entityType: "Category",
      entityId: category.id,
    });
  } catch {
    return { error: "این نامک برای این نوع دسته تکراری است." };
  }

  revalidatePath("/admin/categories");
  return { success: "دسته ایجاد شد." };
}

export async function updateCategoryAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("categories:manage");
  const id = String(formData.get("id") || "");
  if (!id) return { error: "شناسه نامعتبر است." };

  const parsed = categorySchema.safeParse({
    type: formData.get("type"),
    name: formData.get("name"),
    slug: String(formData.get("slug") || "").trim() || undefined,
    description: String(formData.get("description") || "") || undefined,
  });
  if (!parsed.success) return { error: "اطلاعات دسته نامعتبر است." };

  const slug = slugify(parsed.data.slug || parsed.data.name);
  try {
    await prisma.category.update({
      where: { id },
      data: {
        type: parsed.data.type,
        name: parsed.data.name,
        slug,
        description: parsed.data.description?.trim() || null,
      },
    });
  } catch {
    return { error: "به‌روزرسانی دسته ناموفق بود (احتمال تکراری بودن نامک)." };
  }

  await writeAuditLog({
    userId: user.id,
    action: "category.update",
    entityType: "Category",
    entityId: id,
  });
  revalidatePath("/admin/categories");
  return { success: "دسته ذخیره شد." };
}

export async function deleteCategoryAction(formData: FormData): Promise<void> {
  const user = await requireAdminPermission("categories:manage");
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.category.delete({ where: { id } });
  await writeAuditLog({
    userId: user.id,
    action: "category.delete",
    entityType: "Category",
    entityId: id,
  });
  revalidatePath("/admin/categories");
}

export async function createTagAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("categories:manage");
  const parsed = tagSchema.safeParse({
    type: formData.get("type"),
    name: formData.get("name"),
    slug: String(formData.get("slug") || "").trim() || undefined,
  });
  if (!parsed.success) return { error: "اطلاعات برچسب نامعتبر است." };

  const slug = slugify(parsed.data.slug || parsed.data.name);
  try {
    const tag = await prisma.tag.create({
      data: {
        type: parsed.data.type,
        name: parsed.data.name,
        slug,
      },
    });
    await writeAuditLog({
      userId: user.id,
      action: "tag.create",
      entityType: "Tag",
      entityId: tag.id,
    });
  } catch {
    return { error: "این نامک برای این نوع برچسب تکراری است." };
  }

  revalidatePath("/admin/categories");
  return { success: "برچسب ایجاد شد." };
}

export async function deleteTagAction(formData: FormData): Promise<void> {
  const user = await requireAdminPermission("categories:manage");
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.tag.delete({ where: { id } });
  await writeAuditLog({
    userId: user.id,
    action: "tag.delete",
    entityType: "Tag",
    entityId: id,
  });
  revalidatePath("/admin/categories");
}
