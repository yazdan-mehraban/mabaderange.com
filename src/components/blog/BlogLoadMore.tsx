"use client";

import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { Button } from "@/components/ui/Button";
import type {
  PublicBlogArticleListItem,
  PublicBlogCategory,
} from "@/lib/types/public-content";
import { toPersianDigits } from "@/lib/format";

type BlogLoadMoreProps = {
  articles: PublicBlogArticleListItem[];
  categories: PublicBlogCategory[];
  pageSize?: number;
};

export function BlogLoadMore({ articles, categories, pageSize = 4 }: BlogLoadMoreProps) {
  const [visible, setVisible] = useState(pageSize);
  const shown = useMemo(() => articles.slice(0, visible), [articles, visible]);
  const hasMore = visible < articles.length;

  return (
    <div>
      <div className="grid gap-10 md:grid-cols-2">
        {shown.map((article) => (
          <ArticleCard
            key={article.slug}
            article={article}
            category={categories.find((c) => c.slug === article.categorySlug)}
          />
        ))}
      </div>
      {hasMore ? (
        <div className="mt-10 flex justify-center">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setVisible((count) => count + pageSize)}
          >
            نمایش بیشتر ({toPersianDigits(articles.length - visible)} باقی‌مانده)
          </Button>
        </div>
      ) : null}
    </div>
  );
}
