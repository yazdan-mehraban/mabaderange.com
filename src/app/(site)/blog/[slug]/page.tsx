import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { ArticleHtml } from "@/components/blog/ArticleHtml";
import { Breadcrumbs } from "@/components/blog/Breadcrumbs";
import { ShareLinks } from "@/components/blog/ShareLinks";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import {
  extractHeadingsFromHtml,
  getAdjacentArticles,
  getRelatedArticles,
  mapArticleForDetail,
  mapArticleForList,
  mapCategoryForBlog,
} from "@/lib/data/mappers";
import {
  getPublishedArticleBySlug,
  getPublishedArticleCategories,
  getPublishedArticles,
} from "@/lib/data/public";
import { formatPersianDate, formatReadingTime } from "@/lib/format";
import { siteConfig } from "@/lib/site";

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const row = await getPublishedArticleBySlug(slug);
  if (!row) return { title: "مقاله یافت نشد" };
  const article = mapArticleForDetail(row);

  return {
    title: article.seoTitle,
    description: article.seoDescription,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.seoTitle,
      description: article.seoDescription,
      url: `${siteConfig.url}/blog/${article.slug}`,
      publishedTime: article.publishedAt,
      modifiedTime: article.modifiedAt,
      authors: [article.author.name],
      images: [
        {
          url: article.featuredImage,
          alt: article.featuredImageAlt,
        },
      ],
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps<"/blog/[slug]">) {
  await connection();
  const { slug } = await params;
  const row = await getPublishedArticleBySlug(slug);
  if (!row) notFound();
  const article = mapArticleForDetail(row);

  const [allRows, categoryRows] = await Promise.all([
    getPublishedArticles(),
    getPublishedArticleCategories(),
  ]);
  const allArticles = allRows.map(mapArticleForList);
  const blogCategories = categoryRows.map(mapCategoryForBlog);
  const category = blogCategories.find((item) => item.slug === article.categorySlug);
  const headings = extractHeadingsFromHtml(article.contentHtml);
  const related = getRelatedArticles(allArticles, article.slug);
  const { previous, next } = getAdjacentArticles(allArticles, article.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seoDescription,
    image: [`${siteConfig.url}${article.featuredImage}`],
    datePublished: article.publishedAt,
    dateModified: article.modifiedAt,
    author: {
      "@type": "Person",
      name: article.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.nameFa,
      url: siteConfig.url,
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${article.slug}`,
    inLanguage: "fa",
  };

  return (
    <article className="section-space">
      <JsonLd data={articleJsonLd} />
      <Container>
        <Breadcrumbs
          items={[
            { label: "وبلاگ", href: "/blog" },
            ...(category
              ? [{ label: category.title, href: `/blog/category/${category.slug}` }]
              : []),
            { label: article.title },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted">
              {category ? (
                <Link href={`/blog/category/${category.slug}`} className="text-link">
                  {category.title}
                </Link>
              ) : null}
              <span aria-hidden>·</span>
              <time dateTime={article.publishedAt}>
                انتشار: {formatPersianDate(article.publishedAt)}
              </time>
              <span aria-hidden>·</span>
              <time dateTime={article.modifiedAt}>
                به‌روزرسانی: {formatPersianDate(article.modifiedAt)}
              </time>
              <span aria-hidden>·</span>
              <span>{formatReadingTime(article.readingTimeMinutes)}</span>
            </div>

            <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted">{article.excerpt}</p>

            <div className="mt-5 flex items-center gap-3 text-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-turquoise/15 font-bold text-turquoise">
                {article.author.name.slice(0, 1)}
              </div>
              <div>
                <p className="font-semibold">{article.author.name}</p>
                <p className="text-muted">{article.author.role}</p>
              </div>
            </div>

            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[1.6rem]">
              <Image
                src={article.featuredImage}
                alt={article.featuredImageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 70vw"
              />
            </div>

            <div className="mt-10 lg:hidden">
              <TableOfContents headings={headings} />
            </div>

            <div className="mt-10">
              <ArticleHtml html={article.contentHtml} />
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span key={tag} className="sample-badge">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-10 border-t border-border pt-8">
              <ShareLinks title={article.title} slug={article.slug} />
            </div>

            <div className="mt-10 grid gap-4 border-y border-border py-8 sm:grid-cols-2">
              {previous ? (
                <Link
                  href={`/blog/${previous.slug}`}
                  className="group block rounded-[1.2rem] border border-border p-4 hover:border-turquoise"
                >
                  <p className="text-xs text-muted">مقاله قبلی</p>
                  <p className="mt-2 font-semibold group-hover:text-turquoise">{previous.title}</p>
                </Link>
              ) : (
                <div />
              )}
              {next ? (
                <Link
                  href={`/blog/${next.slug}`}
                  className="group block rounded-[1.2rem] border border-border p-4 text-left hover:border-turquoise sm:text-end"
                >
                  <p className="text-xs text-muted">مقاله بعدی</p>
                  <p className="mt-2 font-semibold group-hover:text-turquoise">{next.title}</p>
                </Link>
              ) : null}
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="hidden lg:block">
              <TableOfContents headings={headings} />
            </div>
            <div className="rounded-[1.25rem] border border-border bg-[#efe9dc]/50 p-5">
              <p className="font-semibold">ادامه مسیر یادگیری</p>
              <p className="mt-2 text-sm text-muted">
                اگر این مطلب برایتان مفید بود، کارگاه حضوری یا دوره آنلاین معبد رنگ را ببینید.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Button href="/workshops" variant="primary" className="w-full">
                  آموزشگاه
                </Button>
                <Button href="/courses" variant="secondary" className="w-full">
                  دوره‌های آنلاین
                </Button>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <div className="mt-16">
            <h2 className="mb-8 text-2xl font-bold">مقالات مرتبط</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {related.map((item) => (
                <ArticleCard
                  key={item.slug}
                  article={item}
                  category={blogCategories.find((c) => c.slug === item.categorySlug)}
                />
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </article>
  );
}