import type {
  Article,
  Category,
  Course,
  CourseSection,
  CourseLesson,
  Product,
  ProductImage,
  Tag,
  Workshop,
} from "@prisma/client";
import { formatPlaceholderPrice } from "@/lib/format";
import type {
  ArticleHeading,
  PublicBlogArticle,
  PublicBlogArticleListItem,
  PublicBlogCategory,
} from "@/lib/types/public-content";

export const DEFAULT_PRODUCT_IMAGE = "/images/products/product-vase-turquoise-01.jpg";
export const DEFAULT_ARTICLE_IMAGE = "/images/process/process-hands-wheel-01.jpg";
export const DEFAULT_COURSE_IMAGE = "/images/courses/course-thumb-wheel-01.jpg";
export const DEFAULT_WORKSHOP_IMAGE = "/images/workshop/workshop-space-01.jpg";

type ArticleWithRelations = Article & {
  category: Category | null;
  tags: { tag: Tag }[];
};

type ProductWithRelations = Product & {
  images: ProductImage[];
  category: Category | null;
};

type CourseWithRelations = Course & {
  category: Category | null;
  sections: (CourseSection & { lessons: CourseLesson[] })[];
};

export function productPrimaryImage(images: ProductImage[]): { url: string; alt: string } {
  const img = images.find((i) => i.isPrimary) ?? images[0];
  if (img) return { url: img.url, alt: img.alt || "" };
  return { url: DEFAULT_PRODUCT_IMAGE, alt: "" };
}

export function mapProductForDisplay(product: ProductWithRelations) {
  const { url, alt } = productPrimaryImage(product.images);
  return {
    slug: product.slug,
    title: product.title,
    shortDescription: product.shortDescription ?? "",
    description: product.description ?? "",
    image: url,
    alt: alt || product.title,
    category: product.category?.name ?? "—",
    priceToman: product.salePriceToman ?? product.priceToman,
    featured: product.isFeatured,
    sampleNote: "نمونه محصول قابل ویرایش",
  };
}

export function formatCoursePriceLabel(course: Pick<Course, "isFree" | "priceToman" | "salePriceToman">) {
  if (course.isFree) return "رایگان";
  const toman = course.salePriceToman ?? course.priceToman;
  return formatPlaceholderPrice(toman);
}

export function mapCourseForDisplay(course: CourseWithRelations) {
  const image = course.thumbnailUrl ?? course.promoImageUrl ?? DEFAULT_COURSE_IMAGE;
  const curriculum = course.sections
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .flatMap((section) =>
      section.lessons
        .slice()
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((lesson) => lesson.title),
    );

  return {
    slug: course.slug,
    title: course.title,
    shortDescription: course.shortDescription ?? "",
    description: course.description ?? "",
    image,
    alt: course.title,
    level: course.level ?? "—",
    duration: course.duration ?? "—",
    format: course.format ?? "—",
    priceLabel: formatCoursePriceLabel(course),
    instructorName: course.instructorName ?? "الهام صداقتی",
    sampleNote: "نمونه دوره قابل ویرایش",
    curriculum,
    outcomes: [] as string[],
    isFeatured: course.isFeatured,
  };
}

export function mapCategoryForBlog(category: Category): PublicBlogCategory {
  return {
    slug: category.slug,
    title: category.name,
    description: category.description ?? "",
  };
}

function mapArticleBase(article: ArticleWithRelations): PublicBlogArticleListItem {
  const publishedAt = (article.publishedAt ?? article.createdAt).toISOString();
  const modifiedAt = article.updatedAt.toISOString();
  const title = article.title;

  return {
    slug: article.slug,
    title,
    excerpt: article.excerpt ?? "",
    featuredImage: article.featuredImageUrl ?? DEFAULT_ARTICLE_IMAGE,
    featuredImageAlt: article.featuredImageAlt || title,
    author: {
      name: article.authorName ?? "الهام صداقتی",
      role: "سرامیک‌ساز و مدرس",
    },
    categorySlug: article.category?.slug ?? "",
    tags: article.tags.map((t) => t.tag.name),
    publishedAt,
    modifiedAt,
    seoTitle: article.seoTitle ?? `${title} | معبد رنگ`,
    seoDescription: article.seoDescription ?? article.excerpt ?? "",
    readingTimeMinutes: article.readingTimeMinutes,
    featured: article.isFeatured,
  };
}

export function mapArticleForList(article: ArticleWithRelations): PublicBlogArticleListItem {
  return mapArticleBase(article);
}

export function mapArticleForDetail(article: ArticleWithRelations): PublicBlogArticle {
  return {
    ...mapArticleBase(article),
    contentHtml: article.contentHtml,
  };
}

export function mapWorkshopForDisplay(workshop: Workshop) {
  const detailLines = (workshop.description ?? "")
    .split(/\n+/)
    .map((line) => line.replace(/^[\s•\-–]+/, "").trim())
    .filter(Boolean);

  return {
    id: workshop.id,
    title: workshop.title,
    summary: workshop.summary ?? "",
    details: detailLines,
    image: workshop.imageUrl ?? DEFAULT_WORKSHOP_IMAGE,
    alt: workshop.title,
    scheduleNote: workshop.scheduleNote ?? "زمان‌بندی — به‌زودی",
    capacityNote:
      workshop.capacity != null
        ? `ظرفیت: ${workshop.capacity} نفر`
        : "ظرفیت — به‌زودی",
    sampleNote: "کارگاه قابل ویرایش از پنل مدیریت",
  };
}

export function getRelatedArticles(
  articles: PublicBlogArticleListItem[],
  slug: string,
  limit = 3,
): PublicBlogArticleListItem[] {
  const current = articles.find((a) => a.slug === slug);
  if (!current) return [];
  const sameCategory = articles.filter(
    (a) => a.slug !== slug && a.categorySlug === current.categorySlug && current.categorySlug,
  );
  const others = articles.filter(
    (a) => a.slug !== slug && a.categorySlug !== current.categorySlug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAdjacentArticles(
  articles: PublicBlogArticleListItem[],
  slug: string,
): { previous: PublicBlogArticleListItem | null; next: PublicBlogArticleListItem | null } {
  const index = articles.findIndex((a) => a.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: articles[index + 1] ?? null,
    next: articles[index - 1] ?? null,
  };
}

function stripHtml(text: string): string {
  return text.replace(/<[^>]+>/g, "").trim();
}

export function extractHeadingsFromHtml(html: string): ArticleHeading[] {
  const headings: ArticleHeading[] = [];
  const pattern = /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(html)) !== null) {
    const level = match[1] === "2" ? "h2" : "h3";
    const attrs = match[2] ?? "";
    const rawText = stripHtml(match[3] ?? "");
    if (!rawText) continue;

    const idMatch = attrs.match(/\bid=["']([^"']+)["']/i);
    const id = idMatch?.[1] ?? `section-${index}`;
    index += 1;

    headings.push({ id, text: rawText, type: level });
  }

  return headings;
}