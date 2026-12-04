"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { PublishStatus } from "@prisma/client";
import { z } from "zod";
import { writeAuditLog } from "@/lib/auth/audit";
import { requireAdminPermission, type ActionState } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/slug";

const courseSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: z.string().trim().max(120).optional(),
  shortDescription: z.string().trim().max(2000).optional(),
  description: z.string().trim().max(20000).optional(),
  thumbnailUrl: z.string().trim().max(500).optional(),
  promoImageUrl: z.string().trim().max(500).optional(),
  status: z.nativeEnum(PublishStatus),
  level: z.string().trim().max(80).optional(),
  duration: z.string().trim().max(80).optional(),
  format: z.string().trim().max(80).optional(),
  isFree: z.coerce.boolean().default(false),
  priceToman: z.coerce.number().int().nonnegative().nullable().optional(),
  salePriceToman: z.coerce.number().int().nonnegative().nullable().optional(),
  instructorName: z.string().trim().max(120).optional(),
  isFeatured: z.coerce.boolean().default(false),
  categoryId: z.string().optional(),
  seoTitle: z.string().trim().max(200).optional(),
  seoDescription: z.string().trim().max(500).optional(),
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

function formToCourse(formData: FormData) {
  return courseSchema.safeParse({
    title: formData.get("title"),
    slug: String(formData.get("slug") || "").trim() || undefined,
    shortDescription: String(formData.get("shortDescription") || "") || undefined,
    description: String(formData.get("description") || "") || undefined,
    thumbnailUrl: String(formData.get("thumbnailUrl") || "") || undefined,
    promoImageUrl: String(formData.get("promoImageUrl") || "") || undefined,
    status: formData.get("status") || "draft",
    level: String(formData.get("level") || "") || undefined,
    duration: String(formData.get("duration") || "") || undefined,
    format: String(formData.get("format") || "") || undefined,
    isFree: formData.get("isFree") === "on",
    priceToman: parseOptionalInt(formData, "priceToman"),
    salePriceToman: parseOptionalInt(formData, "salePriceToman"),
    instructorName: String(formData.get("instructorName") || "") || undefined,
    isFeatured: formData.get("isFeatured") === "on",
    categoryId: String(formData.get("categoryId") || "") || undefined,
    seoTitle: String(formData.get("seoTitle") || "") || undefined,
    seoDescription: String(formData.get("seoDescription") || "") || undefined,
  });
}

export async function createCourseAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("courses:manage");
  const parsed = formToCourse(formData);
  if (!parsed.success) return { error: "اطلاعات دوره نامعتبر است." };

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  if (await prisma.course.findUnique({ where: { slug } })) {
    return { error: "این نامک قبلاً استفاده شده است." };
  }

  const course = await prisma.course.create({
    data: {
      title: data.title,
      slug,
      shortDescription: emptyToNull(data.shortDescription),
      description: emptyToNull(data.description),
      thumbnailUrl: emptyToNull(data.thumbnailUrl),
      promoImageUrl: emptyToNull(data.promoImageUrl),
      status: data.status,
      level: emptyToNull(data.level),
      duration: emptyToNull(data.duration),
      format: emptyToNull(data.format),
      isFree: data.isFree,
      priceToman: data.priceToman,
      salePriceToman: data.salePriceToman,
      instructorName: emptyToNull(data.instructorName),
      isFeatured: data.isFeatured,
      categoryId: emptyToNull(data.categoryId),
      seoTitle: emptyToNull(data.seoTitle),
      seoDescription: emptyToNull(data.seoDescription),
      publishedAt: data.status === "published" ? new Date() : null,
    },
  });

  await writeAuditLog({
    userId: user.id,
    action: "course.create",
    entityType: "Course",
    entityId: course.id,
  });

  revalidatePath("/admin/courses");
  revalidatePath("/courses");
  redirect(`/admin/courses/${course.id}`);
}

export async function updateCourseAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("courses:manage");
  const id = String(formData.get("id") || "");
  if (!id) return { error: "شناسه دوره نامعتبر است." };

  const parsed = formToCourse(formData);
  if (!parsed.success) return { error: "اطلاعات دوره نامعتبر است." };

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  const conflict = await prisma.course.findFirst({
    where: { slug, NOT: { id } },
  });
  if (conflict) return { error: "این نامک قبلاً استفاده شده است." };

  const current = await prisma.course.findUnique({ where: { id } });
  if (!current) return { error: "دوره یافت نشد." };

  await prisma.course.update({
    where: { id },
    data: {
      title: data.title,
      slug,
      shortDescription: emptyToNull(data.shortDescription),
      description: emptyToNull(data.description),
      thumbnailUrl: emptyToNull(data.thumbnailUrl),
      promoImageUrl: emptyToNull(data.promoImageUrl),
      status: data.status,
      level: emptyToNull(data.level),
      duration: emptyToNull(data.duration),
      format: emptyToNull(data.format),
      isFree: data.isFree,
      priceToman: data.priceToman,
      salePriceToman: data.salePriceToman,
      instructorName: emptyToNull(data.instructorName),
      isFeatured: data.isFeatured,
      categoryId: emptyToNull(data.categoryId),
      seoTitle: emptyToNull(data.seoTitle),
      seoDescription: emptyToNull(data.seoDescription),
      publishedAt:
        data.status === "published"
          ? current.publishedAt ?? new Date()
          : current.publishedAt,
    },
  });

  await writeAuditLog({
    userId: user.id,
    action: "course.update",
    entityType: "Course",
    entityId: id,
  });

  revalidatePath("/admin/courses");
  revalidatePath(`/admin/courses/${id}`);
  revalidatePath("/courses");
  revalidatePath(`/courses/${slug}`);
  return { success: "دوره ذخیره شد." };
}

export async function deleteCourseAction(formData: FormData): Promise<void> {
  const user = await requireAdminPermission("courses:manage");
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.course.delete({ where: { id } });
  await writeAuditLog({
    userId: user.id,
    action: "course.delete",
    entityType: "Course",
    entityId: id,
  });
  revalidatePath("/admin/courses");
  revalidatePath("/courses");
  redirect("/admin/courses");
}
