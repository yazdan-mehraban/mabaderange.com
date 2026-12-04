export type PublicBlogCategory = {
  slug: string;
  title: string;
  description: string;
};

export type PublicBlogArticleListItem = {
  slug: string;
  title: string;
  excerpt: string;
  featuredImage: string;
  featuredImageAlt: string;
  author: { name: string; role: string };
  categorySlug: string;
  tags: string[];
  publishedAt: string;
  modifiedAt: string;
  seoTitle: string;
  seoDescription: string;
  readingTimeMinutes: number;
  featured?: boolean;
};

export type PublicBlogArticle = PublicBlogArticleListItem & {
  contentHtml: string;
};

export type ArticleHeading = {
  id: string;
  text: string;
  type: "h2" | "h3";
};