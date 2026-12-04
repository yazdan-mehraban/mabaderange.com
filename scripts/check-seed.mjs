import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const [products, articles, courses, workshops, settings, categories] =
  await Promise.all([
    prisma.product.findMany({ select: { slug: true, status: true, title: true } }),
    prisma.article.findMany({ select: { slug: true, status: true } }),
    prisma.course.findMany({ select: { slug: true, status: true } }),
    prisma.workshop.findMany({ select: { slug: true, status: true } }),
    prisma.siteSetting.findMany({ select: { key: true } }),
    prisma.category.findMany({ select: { type: true, slug: true, name: true } }),
  ]);

console.log(
  JSON.stringify(
    { products, articles, courses, workshops, settings, categories },
    null,
    2,
  ),
);

await prisma.$disconnect();
