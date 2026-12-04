import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { PrismaClient, PublishStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

type CredFile = {
  yazdan: { username: string; password: string };
  elham: { username: string; password: string };
};

async function main() {
  const credPath = resolve(process.cwd(), ".credentials/admin-initial.json");
  const creds = JSON.parse(readFileSync(credPath, "utf8")) as CredFile;

  const yazdanHash = await bcrypt.hash(creds.yazdan.password, 12);
  const elhamHash = await bcrypt.hash(creds.elham.password, 12);

  const yazdan = await prisma.user.upsert({
    where: { username: "yazdan" },
    update: {
      passwordHash: yazdanHash,
      role: "super_admin",
      displayName: "یزدان (توسعه‌دهنده)",
      mustChangePassword: true,
      isActive: true,
    },
    create: {
      username: "yazdan",
      passwordHash: yazdanHash,
      role: "super_admin",
      displayName: "یزدان (توسعه‌دهنده)",
      mustChangePassword: true,
    },
  });

  const elham = await prisma.user.upsert({
    where: { username: "elham" },
    update: {
      passwordHash: elhamHash,
      role: "content_manager",
      displayName: "الهام صداقتی",
      mustChangePassword: true,
      isActive: true,
    },
    create: {
      username: "elham",
      passwordHash: elhamHash,
      role: "content_manager",
      displayName: "الهام صداقتی",
      mustChangePassword: true,
    },
  });

  const productCategory = await prisma.category.upsert({
    where: { type_slug: { type: "product", slug: "handmade" } },
    update: {},
    create: {
      type: "product",
      name: "دست‌ساز",
      slug: "handmade",
      description: "آثار سرامیکی دست‌ساز",
    },
  });

  const articleCats = [
    { slug: "techniques", name: "تکنیک‌های سفال" },
    { slug: "materials", name: "مواد و ابزار" },
    { slug: "education", name: "آموزش سرامیک" },
    { slug: "studio-life", name: "زندگی آتلیه" },
  ];

  for (const cat of articleCats) {
    await prisma.category.upsert({
      where: { type_slug: { type: "article", slug: cat.slug } },
      update: { name: cat.name },
      create: { type: "article", slug: cat.slug, name: cat.name },
    });
  }

  const courseCategory = await prisma.category.upsert({
    where: { type_slug: { type: "course", slug: "online" } },
    update: {},
    create: { type: "course", slug: "online", name: "دوره‌های آنلاین" },
  });

  const existingProducts = await prisma.product.count();
  if (existingProducts === 0) {
    const seedProducts = [
      {
        title: "گلدان فیروزه‌ای",
        slug: "vase-turquoise",
        shortDescription: "فرم نرم و لعاب فیروزه‌ای برای فضای آرام خانه.",
        description:
          "این گلدان دست‌ساز با فرم ارگانیک و لعاب فیروزه‌ای ساخته شده است.",
        image: "/images/products/product-vase-turquoise-01.jpg",
        priceToman: 1850000,
        featured: true,
      },
      {
        title: "مجموعه کاسه‌های خاکی",
        slug: "bowls-set",
        shortDescription: "کاسه‌هایی با بافت طبیعی برای میز روزمره.",
        description: "مجموعه کاسه‌های سرامیکی با رنگ‌های خاکی و لبه‌های نرم.",
        image: "/images/products/products-bowls-01.jpg",
        priceToman: 2400000,
        featured: true,
      },
      {
        title: "فنجان زیتونی",
        slug: "cup-olive",
        shortDescription: "فنجان با لعاب زیتونی برای نوشیدنی‌های گرم.",
        description: "فنجان سرامیکی با فرم جمع‌وجور و لعاب زیتونی.",
        image: "/images/products/product-cup-olive-01.jpg",
        priceToman: 680000,
        featured: true,
      },
    ];

    for (const item of seedProducts) {
      await prisma.product.create({
        data: {
          title: item.title,
          slug: item.slug,
          shortDescription: item.shortDescription,
          description: item.description,
          status: PublishStatus.published,
          priceToman: item.priceToman,
          stockQty: 5,
          isFeatured: item.featured,
          categoryId: productCategory.id,
          publishedAt: new Date(),
          seoTitle: `${item.title} | معبد رنگ`,
          seoDescription: item.shortDescription,
          images: {
            create: [
              {
                url: item.image,
                alt: item.title,
                isPrimary: true,
                sortOrder: 0,
              },
            ],
          },
        },
      });
    }
  }

  const existingCourses = await prisma.course.count();
  if (existingCourses === 0) {
    await prisma.course.create({
      data: {
        title: "آشنایی با چرخ سفالگری",
        slug: "beginner-wheel",
        shortDescription: "از آماده‌سازی گل تا اولین فرم‌های متقارن روی چرخ.",
        description: "دوره آنلاین مقدماتی کار روی چرخ سفالگری.",
        thumbnailUrl: "/images/courses/course-thumb-wheel-01.jpg",
        status: PublishStatus.published,
        level: "مقدماتی",
        duration: "۶ جلسه نمونه",
        format: "آنلاین",
        instructorName: "الهام صداقتی",
        isFeatured: true,
        categoryId: courseCategory.id,
        publishedAt: new Date(),
        sections: {
          create: [
            {
              title: "شروع",
              sortOrder: 0,
              lessons: {
                create: [
                  {
                    title: "آماده‌سازی گل",
                    contentHtml: "<p>آشنایی با ابزار و آماده‌سازی گل.</p>",
                    sortOrder: 0,
                    isPreview: true,
                  },
                ],
              },
            },
          ],
        },
      },
    });
  }

  const techniques = await prisma.category.findFirst({
    where: { type: "article", slug: "techniques" },
  });

  const existingArticles = await prisma.article.count();
  if (existingArticles === 0 && techniques) {
    await prisma.article.create({
      data: {
        title: "شروع کار روی چرخ سفالگری: از ترس گل تا اولین کاسه",
        slug: "beginning-on-the-wheel",
        excerpt:
          "راهنمای آرام برای اولین جلسه‌های کار روی چرخ؛ آماده‌سازی گل، مرکز‌کردن و ساخت یک فرم ساده.",
        contentHtml:
          "<p>اولین بار که پشت چرخ می‌نشینید، گل ممکن است لجوج به‌نظر برسد.</p><h2>آماده‌سازی گل</h2><p>پیش از روشن‌کردن چرخ، گل را ورز دهید.</p>",
        featuredImageUrl: "/images/process/process-hands-wheel-01.jpg",
        featuredImageAlt: "دست‌ها روی چرخ سفالگری",
        status: PublishStatus.published,
        publishedAt: new Date("2025-11-10T09:00:00.000Z"),
        readingTimeMinutes: 7,
        authorId: elham.id,
        authorName: "الهام صداقتی",
        categoryId: techniques.id,
        isFeatured: true,
        seoTitle: "شروع کار روی چرخ سفالگری | معبد رنگ",
        seoDescription: "آموزش مقدماتی کار روی چرخ سفالگری در آتلیه معبد رنگ.",
      },
    });
  }

  const existingWorkshops = await prisma.workshop.count();
  if (existingWorkshops === 0) {
    await prisma.workshop.create({
      data: {
        title: "کارگاه یک‌روزه آشنایی",
        slug: "one-day-intro",
        summary: "آشنایی با گل، مرکز‌کردن روی چرخ و ساخت یک فرم ساده.",
        description: "کارگاه حضوری مقدماتی در آتلیه معبد رنگ.",
        imageUrl: "/images/workshop/workshop-space-01.jpg",
        location: "آدرس به‌زودی اعلام می‌شود",
        scheduleNote: "زمان‌بندی نمونه — به‌زودی",
        capacity: 8,
        registrationOpen: true,
        status: PublishStatus.published,
      },
    });
  }

  await prisma.siteSetting.upsert({
    where: { key: "site" },
    update: {},
    create: {
      key: "site",
      value: {
        titleFa: "معبد رنگ",
        titleEn: "Mabade Rang",
        tagline: "آتلیه سرامیک و آموزش هنر خاک",
        description:
          "آتلیه معبد رنگ — کارگاه‌های حضوری سرامیک، دوره‌های آنلاین، و آثار دست‌ساز سفالی.",
        email: "",
        phone: "",
        address: "",
        instagram: "",
        telegram: "",
      },
    },
  });

  await prisma.siteSetting.upsert({
    where: { key: "homepage" },
    update: {},
    create: {
      key: "homepage",
      value: {
        heroTitle: "معبد رنگ",
        heroDescription:
          "آتلیه‌ای برای سفالگری، آموزش و آثار دست‌ساز — جایی که خاک به فرم و رنگ بدل می‌شود.",
        heroImage: "/images/hero/hero-ceramics-banner-01.jpg",
      },
    },
  });

  console.log("Seed complete.");
  console.log(`Users ready: ${yazdan.username}, ${elham.username}`);
  console.log("Initial passwords are only in .credentials/admin-initial.json");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
