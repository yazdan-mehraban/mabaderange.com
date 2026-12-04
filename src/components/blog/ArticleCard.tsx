import Image from "next/image";
import Link from "next/link";
import type {
  PublicBlogArticleListItem,
  PublicBlogCategory,
} from "@/lib/types/public-content";
import { formatPersianDate, formatReadingTime } from "@/lib/format";

type ArticleCardProps = {
  article: PublicBlogArticleListItem;
  category?: PublicBlogCategory;
  featured?: boolean;
};

export function ArticleCard({ article, category, featured = false }: ArticleCardProps) {
  return (
    <article className={featured ? "grid gap-6 lg:grid-cols-2 lg:items-center" : ""}>
      <Link href={`/blog/${article.slug}`} className="group block">
        <div
          className={`relative overflow-hidden rounded-[1.4rem] bg-beige/25 ${
            featured ? "aspect-[16/11]" : "aspect-[4/3]"
          }`}
        >
          <Image
            src={article.featuredImage}
            alt={article.featuredImageAlt}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes={featured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          />
        </div>
      </Link>
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-muted">
          {category ? (
            <Link href={`/blog/category/${category.slug}`} className="text-link">
              {category.title}
            </Link>
          ) : null}
          <span aria-hidden>·</span>
          <time dateTime={article.publishedAt}>{formatPersianDate(article.publishedAt)}</time>
          <span aria-hidden>·</span>
          <span>{formatReadingTime(article.readingTimeMinutes)}</span>
        </div>
        <h2 className={`font-bold leading-tight ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          <Link href={`/blog/${article.slug}`} className="hover:text-turquoise">
            {article.title}
          </Link>
        </h2>
        <p className="mt-3 text-muted">{article.excerpt}</p>
        <Link href={`/blog/${article.slug}`} className="text-link mt-4 inline-block text-sm font-semibold">
          ادامه مطلب
        </Link>
      </div>
    </article>
  );
}
