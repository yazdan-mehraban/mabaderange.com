"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { PublishStatus } from "@prisma/client";
import { z } from "zod";
import { writeAuditLog } from "@/lib/auth/audit";
import { requireAdminPermission, type ActionState } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/slug";

const productSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: z.string().trim().max(120).optional(),
  shortDescription: z.string().trim().max(2000).optional(),
  description: z.string().trim().max(20000).optional(),
  specifications: z.string().trim().max(20000).optional(),
  status: z.nativeEnum(PublishStatus),
  priceToman: z.coerce.number().int().nonnegative().nullable().optional(),
  salePriceToman: z.coerce.number().int().nonnegative().nullable().optional(),
  sku: z.string().trim().max(64).optional(),
  stockQty: z.coerce.number().int().nonnegative().default(0),
  trackInventory: z.coerce.boolean().default(true),
  isFeatured: z.coerce.boolean().default(false),
  isAvailable: z.coerce.boolean().default(true),
  categoryId: z.string().optional(),
  seoTitle: z.string().trim().max(200).optional(),
  seoDescription: z.string().trim().max(500).optional(),
  imageUrl: z.string().trim().max(500).optional(),
  imageAlt: z.string().trim().max(200).optional(),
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

function formToProduct(formData: FormData) {
  return productSchema.safeParse({
    title: formData.get("title"),
    slug: String(formData.get("slug") || "").trim() || undefined,
    shortDescription: String(formData.get("shortDescription") || "") || undefined,
    description: String(formData.get("description") || "") || undefined,
    specifications: String(formData.get("specifications") || "") || undefined,
    status: formData.get("status") || "draft",
    priceToman: parseOptionalInt(formData, "priceToman"),
    salePriceToman: parseOptionalInt(formData, "salePriceToman"),
    sku: String(formData.get("sku") || "") || undefined,
    stockQty: formData.get("stockQty") || 0,
    trackInventory: formData.get("trackInventory") === "on",
    isFeatured: formData.get("isFeatured") === "on",
    isAvailable: formData.get("isAvailable") === "on",
    categoryId: String(formData.get("categoryId") || "") || undefined,
    seoTitle: String(formData.get("seoTitle") || "") || undefined,
    seoDescription: String(formData.get("seoDescription") || "") || undefined,
    imageUrl: String(formData.get("imageUrl") || "") || undefined,
    imageAlt: String(formData.get("imageAlt") || "") || undefined,
  });
}

export async function createProductAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("products:manage");
  const parsed = formToProduct(formData);
  if (!parsed.success) {
    return { error: "اطلاعات محصول نامعتبر است." };
  }

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);

  const existing = await prisma.product.findUnique({ where: { slug } });
  if (existing) return { error: "این نامک قبلاً استفاده شده است." };

  const product = await prisma.product.create({
    data: {
      title: data.title,
      slug,
      shortDescription: emptyToNull(data.shortDescription),
      description: emptyToNull(data.description),
      specifications: emptyToNull(data.specifications),
      status: data.status,
      priceToman: data.priceToman,
      salePriceToman: data.salePriceToman,
      sku: emptyToNull(data.sku),
      stockQty: data.stockQty,
      trackInventory: data.trackInventory,
      isFeatured: data.isFeatured,
      isAvailable: data.isAvailable,
      categoryId: emptyToNull(data.categoryId),
      seoTitle: emptyToNull(data.seoTitle),
      seoDescription: emptyToNull(data.seoDescription),
      publishedAt: data.status === "published" ? new Date() : null,
      images: data.imageUrl
        ? {
            create: [
              {
                url: data.imageUrl,
                alt: data.imageAlt || data.title,
                isPrimary: true,
                sortOrder: 0,
              },
            ],
          }
        : undefined,
    },
  });

  await writeAuditLog({
    userId: user.id,
    action: "product.create",
    entityType: "Product",
    entityId: product.id,
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  redirect(`/admin/products/${product.id}`);
}

export async function updateProductAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("products:manage");
  const id = String(formData.get("id") || "");
  if (!id) return { error: "شناسه محصول نامعتبر است." };

  const parsed = formToProduct(formData);
  if (!parsed.success) return { error: "اطلاعات محصول نامعتبر است." };

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  const conflict = await prisma.product.findFirst({
    where: { slug, NOT: { id } },
  });
  if (conflict) return { error: "این نامک قبلاً استفاده شده است." };

  const current = await prisma.product.findUnique({ where: { id } });
  if (!current) return { error: "محصول یافت نشد." };

  await prisma.product.update({
    where: { id },
    data: {
      title: data.title,
      slug,
      shortDescription: emptyToNull(data.shortDescription),
      description: emptyToNull(data.description),
      specifications: emptyToNull(data.specifications),
      status: data.status,
      priceToman: data.priceToman,
      salePriceToman: data.salePriceToman,
      sku: emptyToNull(data.sku),
      stockQty: data.stockQty,
      trackInventory: data.trackInventory,
      isFeatured: data.isFeatured,
      isAvailable: data.isAvailable,
      categoryId: emptyToNull(data.categoryId),
      seoTitle: emptyToNull(data.seoTitle),
      seoDescription: emptyToNull(data.seoDescription),
      publishedAt:
        data.status === "published"
          ? current.publishedAt ?? new Date()
          : current.publishedAt,
    },
  });

  if (data.imageUrl) {
    const primary = await prisma.productImage.findFirst({
      where: { productId: id, isPrimary: true },
    });
    if (primary) {
      await prisma.productImage.update({
        where: { id: primary.id },
        data: { url: data.imageUrl, alt: data.imageAlt || data.title },
      });
    } else {
      await prisma.productImage.create({
        data: {
          productId: id,
          url: data.imageUrl,
          alt: data.imageAlt || data.title,
          isPrimary: true,
          sortOrder: 0,
        },
      });
    }
  }

  await writeAuditLog({
    userId: user.id,
    action: "product.update",
    entityType: "Product",
    entityId: id,
  });

  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${id}`);
  revalidatePath("/shop");
  revalidatePath(`/shop/${slug}`);
  return { success: "محصول ذخیره شد." };
}

export async function deleteProductAction(formData: FormData): Promise<void> {
  const user = await requireAdminPermission("products:manage");
  const id = String(formData.get("id") || "");
  if (!id) return;

  await prisma.product.delete({ where: { id } });
  await writeAuditLog({
    userId: user.id,
    action: "product.delete",
    entityType: "Product",
    entityId: id,
  });
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  redirect("/admin/products");
}
