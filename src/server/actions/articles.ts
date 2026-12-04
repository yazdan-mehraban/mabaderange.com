"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { PublishStatus } from "@prisma/client";
import { z } from "zod";
import { writeAuditLog } from "@/lib/auth/audit";
import { requireAdminPermission, type ActionState } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { estimateReadingTime, slugify } from "@/lib/slug";

const articleSchema = z.object({
  title: z.string().trim().min(2).max(250),
  slug: z.string().trim().max(120).optional(),
  excerpt: z.string().trim().max(2000).optional(),
  contentHtml: z.string().trim().min(1),
  featuredImageUrl: z.string().trim().max(500).optional(),
  featuredImageAlt: z.string().trim().max(200).optional(),
  status: z.nativeEnum(PublishStatus),
  categoryId: z.string().optional(),
  isFeatured: z.coerce.boolean().default(false),
  seoTitle: z.string().trim().max(200).optional(),
  seoDescription: z.string().trim().max(500).optional(),
  authorName: z.string().trim().max(120).optional(),
});

function emptyToNull(value?: string | null) {
  const v = value?.trim();
  return v ? v : null;
}

function formToArticle(formData: FormData) {
  return articleSchema.safeParse({
    title: formData.get("title"),
    slug: String(formData.get("slug") || "").trim() || undefined,
    excerpt: String(formData.get("excerpt") || "") || undefined,
    contentHtml: String(formData.get("contentHtml") || ""),
    featuredImageUrl: String(formData.get("featuredImageUrl") || "") || undefined,
    featuredImageAlt: String(formData.get("featuredImageAlt") || "") || undefined,
    status: formData.get("status") || "draft",
    categoryId: String(formData.get("categoryId") || "") || undefined,
    isFeatured: formData.get("isFeatured") === "on",
    seoTitle: String(formData.get("seoTitle") || "") || undefined,
    seoDescription: String(formData.get("seoDescription") || "") || undefined,
    authorName: String(formData.get("authorName") || "") || undefined,
  });
}

export async function createArticleAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("blog:manage");
  const parsed = formToArticle(formData);
  if (!parsed.success) return { error: "اطلاعات مقاله نامعتبر است." };

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  if (await prisma.article.findUnique({ where: { slug } })) {
    return { error: "این نامک قبلاً استفاده شده است." };
  }

  const article = await prisma.article.create({
    data: {
      title: data.title,
      slug,
      excerpt: emptyToNull(data.excerpt),
      contentHtml: data.contentHtml,
      featuredImageUrl: emptyToNull(data.featuredImageUrl),
      featuredImageAlt: data.featuredImageAlt || "",
      status: data.status,
      categoryId: emptyToNull(data.categoryId),
      isFeatured: data.isFeatured,
      seoTitle: emptyToNull(data.seoTitle),
      seoDescription: emptyToNull(data.seoDescription),
      authorId: user.id,
      authorName: data.authorName || user.displayName,
      readingTimeMinutes: estimateReadingTime(data.contentHtml),
      publishedAt: data.status === "published" ? new Date() : null,
    },
  });

  await writeAuditLog({
    userId: user.id,
    action: "article.create",
    entityType: "Article",
    entityId: article.id,
  });

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  redirect(`/admin/blog/${article.id}`);
}

export async function updateArticleAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("blog:manage");
  const id = String(formData.get("id") || "");
  if (!id) return { error: "شناسه مقاله نامعتبر است." };

  const parsed = formToArticle(formData);
  if (!parsed.success) return { error: "اطلاعات مقاله نامعتبر است." };

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  const conflict = await prisma.article.findFirst({
    where: { slug, NOT: { id } },
  });
  if (conflict) return { error: "این نامک قبلاً استفاده شده است." };

  const current = await prisma.article.findUnique({ where: { id } });
  if (!current) return { error: "مقاله یافت نشد." };

  await prisma.article.update({
    where: { id },
    data: {
      title: data.title,
      slug,
      excerpt: emptyToNull(data.excerpt),
      contentHtml: data.contentHtml,
      featuredImageUrl: emptyToNull(data.featuredImageUrl),
      featuredImageAlt: data.featuredImageAlt || "",
      status: data.status,
      categoryId: emptyToNull(data.categoryId),
      isFeatured: data.isFeatured,
      seoTitle: emptyToNull(data.seoTitle),
      seoDescription: emptyToNull(data.seoDescription),
      authorName: data.authorName || current.authorName || user.displayName,
      readingTimeMinutes: estimateReadingTime(data.contentHtml),
      publishedAt:
        data.status === "published"
          ? current.publishedAt ?? new Date()
          : current.publishedAt,
    },
  });

  await writeAuditLog({
    userId: user.id,
    action: "article.update",
    entityType: "Article",
    entityId: id,
  });

  revalidatePath("/admin/blog");
  revalidatePath(`/admin/blog/${id}`);
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  return { success: "مقاله ذخیره شد." };
}

export async function deleteArticleAction(formData: FormData): Promise<void> {
  const user = await requireAdminPermission("blog:manage");
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.article.delete({ where: { id } });
  await writeAuditLog({
    userId: user.id,
    action: "article.delete",
    entityType: "Article",
    entityId: id,
  });
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  redirect("/admin/blog");
}
