import type { MetadataRoute } from "next";
import { connection } from "next/server";
import {
  getPublishedArticleCategories,
  getPublishedArticles,
  getPublishedCourses,
  getPublishedProducts,
} from "@/lib/data/public";
import { siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();

  const [products, courses, articles, categories] = await Promise.all([
    getPublishedProducts(),
    getPublishedCourses(),
    getPublishedArticles(),
    getPublishedArticleCategories(),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/workshops",
    "/courses",
    "/shop",
    "/portfolio",
    "/blog",
    "/contact",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : path === "/blog" ? 0.85 : 0.8,
  }));

  const courseRoutes = courses.map((course) => ({
    url: `${siteConfig.url}/courses/${course.slug}`,
    lastModified: course.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const productRoutes = products.map((product) => ({
    url: `${siteConfig.url}/shop/${product.slug}`,
    lastModified: product.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${siteConfig.url}/blog/${article.slug}`,
    lastModified: article.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const categoryRoutes = categories.map((category) => ({
    url: `${siteConfig.url}/blog/category/${category.slug}`,
    lastModified: category.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.65,
  }));

  return [
    ...staticRoutes,
    ...courseRoutes,
    ...productRoutes,
    ...articleRoutes,
    ...categoryRoutes,
  ];
}