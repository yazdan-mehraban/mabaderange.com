import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { Breadcrumbs } from "@/components/blog/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mapArticleForList, mapCategoryForBlog } from "@/lib/data/mappers";
import {
  getPublishedArticleCategoryBySlug,
  getPublishedArticlesByCategorySlug,
} from "@/lib/data/public";
import { siteConfig } from "@/lib/site";

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/blog/category/[category]">): Promise<Metadata> {
  await connection();
  const { category: categorySlug } = await params;
  const row = await getPublishedArticleCategoryBySlug(categorySlug);
  if (!row) return { title: "دسته یافت نشد" };
  const category = mapCategoryForBlog(row);

  return {
    title: `${category.title} | وبلاگ`,
    description: category.description,
    alternates: { canonical: `/blog/category/${category.slug}` },
    openGraph: {
      title: `${category.title} | ${siteConfig.nameFa}`,
      description: category.description,
      url: `${siteConfig.url}/blog/category/${category.slug}`,
    },
  };
}

export default async function BlogCategoryPage({
  params,
}: PageProps<"/blog/category/[category]">) {
  await connection();
  const { category: categorySlug } = await params;
  const row = await getPublishedArticleCategoryBySlug(categorySlug);
  if (!row) notFound();
  const category = mapCategoryForBlog(row);

  const articleRows = await getPublishedArticlesByCategorySlug(category.slug);
  const articles = articleRows.map(mapArticleForList);

  return (
    <section className="section-space">
      <Container>
        <Breadcrumbs
          items={[
            { label: "وبلاگ", href: "/blog" },
            { label: category.title },
          ]}
        />
        <SectionHeading
          as="h1"
          eyebrow="دسته‌بندی"
          title={category.title}
          description={category.description || undefined}
        />

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {articles.length > 0 ? (
            articles.map((article) => (
              <ArticleCard key={article.slug} article={article} category={category} />
            ))
          ) : (
            <p className="text-muted">هنوز مقاله‌ای در این دسته منتشر نشده است.</p>
          )}
        </div>
      </Container>
    </section>
  );
}