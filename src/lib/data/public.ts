import { CategoryType } from "@prisma/client";
import { connection } from "next/server";
import { prisma } from "@/lib/db";
import { siteConfig } from "@/lib/site";

async function ensureDynamic() {
  await connection();
}

const productInclude = {
  category: true,
  images: { orderBy: [{ isPrimary: "desc" as const }, { sortOrder: "asc" as const }] },
};

const articleInclude = {
  category: true,
  tags: { include: { tag: true } },
} as const;

const courseInclude = {
  category: true,
  sections: {
    orderBy: { sortOrder: "asc" as const },
    include: { lessons: { orderBy: { sortOrder: "asc" as const } } },
  },
} as const;

export async function getPublishedProducts() {
  await ensureDynamic();
  return prisma.product.findMany({
    where: { status: "published", isAvailable: true },
    orderBy: [{ isFeatured: "desc" }, { updatedAt: "desc" }],
    include: productInclude,
  });
}

export async function getFeaturedPublishedProducts(limit = 4) {
  await ensureDynamic();
  return prisma.product.findMany({
    where: { status: "published", isAvailable: true, isFeatured: true },
    orderBy: { updatedAt: "desc" },
    take: limit,
    include: productInclude,
  });
}

export async function getPublishedProductBySlug(slug: string) {
  await ensureDynamic();
  return prisma.product.findFirst({
    where: { slug, status: "published", isAvailable: true },
    include: productInclude,
  });
}

export async function getPublishedArticles() {
  await ensureDynamic();
  return prisma.article.findMany({
    where: { status: "published" },
    orderBy: [{ isFeatured: "desc" }, { publishedAt: "desc" }],
    include: articleInclude,
  });
}

export async function getPublishedArticleBySlug(slug: string) {
  await ensureDynamic();
  return prisma.article.findFirst({
    where: { slug, status: "published" },
    include: articleInclude,
  });
}

export async function getPublishedArticleCategories() {
  await ensureDynamic();
  return prisma.category.findMany({
    where: { type: CategoryType.article },
    orderBy: { name: "asc" },
  });
}

export async function getPublishedArticleCategoryBySlug(slug: string) {
  await ensureDynamic();
  return prisma.category.findFirst({
    where: { type: CategoryType.article, slug },
  });
}

export async function getPublishedArticlesByCategorySlug(categorySlug: string) {
  await ensureDynamic();
  return prisma.article.findMany({
    where: {
      status: "published",
      category: { slug: categorySlug, type: CategoryType.article },
    },
    orderBy: [{ isFeatured: "desc" }, { publishedAt: "desc" }],
    include: articleInclude,
  });
}

export async function getPublishedCourses() {
  await ensureDynamic();
  return prisma.course.findMany({
    where: { status: "published" },
    orderBy: [{ isFeatured: "desc" }, { updatedAt: "desc" }],
    include: courseInclude,
  });
}

export async function getFeaturedPublishedCourses(limit = 3) {
  await ensureDynamic();
  return prisma.course.findMany({
    where: { status: "published", isFeatured: true },
    orderBy: { updatedAt: "desc" },
    take: limit,
    include: courseInclude,
  });
}

export async function getPublishedCourseBySlug(slug: string) {
  await ensureDynamic();
  return prisma.course.findFirst({
    where: { slug, status: "published" },
    include: courseInclude,
  });
}

export async function getPublishedWorkshops() {
  await ensureDynamic();
  return prisma.workshop.findMany({
    where: { status: "published" },
    orderBy: { updatedAt: "desc" },
  });
}

export async function getSiteSetting(key: string) {
  await ensureDynamic();
  const row = await prisma.siteSetting.findUnique({ where: { key } });
  return row?.value ?? null;
}

export type HomepageSettingValue = {
  heroTitle?: string;
  heroDescription?: string;
  heroImage?: string;
};

export async function getHomepageSetting(): Promise<HomepageSettingValue | null> {
  const value = await getSiteSetting("homepage");
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as HomepageSettingValue;
}

export type PublicSiteSettings = {
  titleFa: string;
  titleEn: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  instagram: string;
  telegram: string;
};

function pickString(raw: Record<string, unknown>, key: string, fallback: string) {
  const value = raw[key];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

export async function getPublicSiteSettings(): Promise<PublicSiteSettings> {
  const value = await getSiteSetting("site");
  const raw =
    value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : {};

  return {
    titleFa: pickString(raw, "titleFa", siteConfig.nameFa),
    titleEn: pickString(raw, "titleEn", siteConfig.nameEn),
    tagline: pickString(raw, "tagline", siteConfig.tagline),
    description: pickString(raw, "description", siteConfig.description),
    email: pickString(raw, "email", siteConfig.emailPlaceholder),
    phone: pickString(raw, "phone", siteConfig.phonePlaceholder),
    address: pickString(raw, "address", siteConfig.addressPlaceholder),
    instagram: pickString(raw, "instagram", siteConfig.social.instagram),
    telegram: pickString(raw, "telegram", siteConfig.social.telegram),
  };
}
