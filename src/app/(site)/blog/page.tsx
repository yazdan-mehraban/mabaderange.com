import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { BlogLoadMore } from "@/components/blog/BlogLoadMore";
import { BlogSearch } from "@/components/blog/BlogSearch";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mapArticleForList, mapCategoryForBlog } from "@/lib/data/mappers";
import { getPublishedArticleCategories, getPublishedArticles } from "@/lib/data/public";
import { siteConfig } from "@/lib/site";

export const instant = false;

export const metadata: Metadata = {
  title: "وبلاگ",
  description:
    "مقالات آموزشی و تحریری معبد رنگ درباره سفال، سرامیک، تکنیک‌ها، مواد و تجربه کارگاه.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `وبلاگ | ${siteConfig.nameFa}`,
    description:
      "مقالات آموزشی و تحریری درباره سفالگری، لعاب، ابزار و زندگی آتلیه در معبد رنگ.",
    url: `${siteConfig.url}/blog`,
  },
};

export default async function BlogPage() {
  await connection();
  const [rows, categoryRows] = await Promise.all([
    getPublishedArticles(),
    getPublishedArticleCategories(),
  ]);
  const articles = rows.map(mapArticleForList);
  const blogCategories = categoryRows.map(mapCategoryForBlog);

  const featured = articles.filter((a) => a.featured).slice(0, 1);
  const latest = articles.filter((article) => !featured.some((item) => item.slug === article.slug));

  return (
    <section className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            as="h1"
            eyebrow="وبلاگ"
            title="یادداشت‌های خاک و رنگ"
            description="محتوای آموزشی و تحریری درباره سفالگری، سرامیک و تجربه آتلیه — از پنل مدیریت قابل ویرایش است."
          />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <BlogSearch />
          <div className="flex flex-wrap gap-2 self-start">
            {blogCategories.length > 0 ? (
              blogCategories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/blog/category/${category.slug}`}
                  className="rounded-full border border-border bg-surface px-3 py-2 text-sm text-charcoal transition hover:border-turquoise hover:text-turquoise"
                >
                  {category.title}
                </Link>
              ))
            ) : (
              <p className="text-sm text-muted">دسته‌بندی مقاله هنوز تعریف نشده است.</p>
            )}
          </div>
        </div>

        {featured[0] ? (
          <div className="mt-14 border-b border-border pb-14">
            <p className="eyebrow mb-6">مقاله ویژه</p>
            <ArticleCard
              article={featured[0]}
              category={blogCategories.find((c) => c.slug === featured[0].categorySlug)}
              featured
            />
          </div>
        ) : null}

        <div className="mt-14">
          <h2 className="mb-8 text-2xl font-bold">تازه‌ترین مطالب</h2>
          {articles.length === 0 ? (
            <p className="text-muted">هنوز مقاله‌ای منتشر نشده است.</p>
          ) : (
            <BlogLoadMore
              articles={latest.length ? latest : articles}
              categories={blogCategories}
            />
          )}
        </div>
      </Container>
    </section>
  );
}