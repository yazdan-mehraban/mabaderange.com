import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { artist } from "@/content/artist";
import { portfolioItems } from "@/content/portfolio";
import { testimonials } from "@/content/testimonials";
import { workshopsIntro } from "@/content/workshops";
import {
  mapCourseForDisplay,
  mapProductForDisplay,
} from "@/lib/data/mappers";
import {
  getFeaturedPublishedCourses,
  getFeaturedPublishedProducts,
  getHomepageSetting,
  getPublishedCourses,
  getPublishedProducts,
  getPublicSiteSettings,
} from "@/lib/data/public";
import { formatPlaceholderPrice } from "@/lib/format";
import { siteConfig } from "@/lib/site";

export const instant = false;

export const metadata: Metadata = {
  title: `${siteConfig.nameFa} | آتلیه سرامیک`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const whyPoints = [
  {
    title: "یادگیری با دست",
    text: "تمرکز بر تجربه لمسی روی چرخ و ساخت فرم‌های واقعی، نه فقط تئوری.",
  },
  {
    title: "فضای آرام آتلیه",
    text: "کارگاه‌هایی با ریتم آهسته، توجه فردی و احترام به فرآیند پخت.",
  },
  {
    title: "مسیر آنلاین و حضوری",
    text: "از دوره‌های ویدیویی تا جلسات حضوری — متناسب با سطح و زمان شما.",
  },
];

const defaultHero = {
  heroTitle: siteConfig.nameFa,
  heroDescription:
    "خاک، رنگ و فرم؛ آتلیه‌ای برای ساخت و آموختن سرامیک",
  heroImage: "/images/hero/hero-ceramics-banner-01.jpg",
};

export default async function HomePage() {
  await connection();

  const [
    homepageSetting,
    featuredProductRows,
    featuredCourseRows,
    allCourseRows,
    allProductRows,
    siteSettings,
  ] = await Promise.all([
    getHomepageSetting(),
    getFeaturedPublishedProducts(4),
    getFeaturedPublishedCourses(3),
    getPublishedCourses(),
    getPublishedProducts(),
    getPublicSiteSettings(),
  ]);

  const hero = {
    title: homepageSetting?.heroTitle?.trim() || defaultHero.heroTitle,
    description: homepageSetting?.heroDescription?.trim() || defaultHero.heroDescription,
    image: homepageSetting?.heroImage?.trim() || defaultHero.heroImage,
  };

  const featuredProducts = (
    featuredProductRows.length > 0 ? featuredProductRows : allProductRows.slice(0, 4)
  ).map(mapProductForDisplay);

  const courseRows =
    featuredCourseRows.length > 0 ? featuredCourseRows : allCourseRows.slice(0, 3);
  const courses = courseRows.map(mapCourseForDisplay);

  const teaserPortfolio = portfolioItems.slice(0, 4);

  return (
    <>
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <Image
          src={hero.image}
          alt="چیدمان آثار سرامیکی دست‌ساز در نور طبیعی"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-charcoal/70 via-charcoal/45 to-charcoal/25" />
        <Container className="relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-28 sm:pb-20 sm:pt-32">
          <div className="max-w-2xl text-white">
            <p className="mb-3 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              {siteConfig.nameFa}
            </p>
            <h1 className="text-balance text-2xl font-semibold leading-relaxed sm:text-3xl md:text-[2rem]">
              {hero.title === siteConfig.nameFa
                ? defaultHero.heroDescription
                : hero.title}
            </h1>
            {hero.description ? (
              <p className="mt-4 max-w-xl text-base leading-8 text-white/85 sm:text-lg">
                {hero.description}
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/workshops" variant="primary">
                کارگاه حضوری
              </Button>
              <Button
                href="/courses"
                variant="secondary"
                className="border-white/70 text-white hover:bg-white/10"
              >
                دوره‌های آنلاین
              </Button>
              <Button href="/shop" variant="ghost" className="text-white hover:border-white/40">
                فروشگاه
              </Button>
            </div>
          </div>
        </Container>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-off-white"
          style={{
            clipPath: "ellipse(75% 100% at 50% 100%)",
          }}
        />
      </section>

      <section className="section-space">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden organic-curve bg-beige/40 lg:mx-0">
              <Image
                src={artist.portraitImage}
                alt="پرتره فضای کار هنرمند در استودیو سرامیک"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 420px"
              />
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <SectionHeading
              eyebrow="هنرمند و آتلیه"
              title="آشنایی با معبد رنگ"
              description={artist.shortBio}
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/about" variant="secondary">
                درباره آتلیه
              </Button>
              <Button href="/portfolio" variant="ghost">
                نمونه کارها
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-space bg-[#efe9dc]/55">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="کارگاه حضوری"
              title={workshopsIntro.title}
              description={workshopsIntro.lead}
            />
            <Button href="/workshops" variant="primary" className="mt-6">
              جزئیات کارگاه‌ها
            </Button>
          </Reveal>
          <Reveal delayMs={100}>
            <div className="relative aspect-[5/4] overflow-hidden organic-panel">
              <Image
                src={workshopsIntro.image}
                alt={workshopsIntro.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="آموزش آنلاین"
              title="دوره‌هایی برای تمرین مداوم"
              description="مسیرهای یادگیری برای آشنایی با چرخ، لعاب و تمرین استودیویی از راه دور."
            />
          </Reveal>
          {courses.length === 0 ? (
            <p className="mt-10 text-muted">فعلاً دوره‌ای منتشر نشده است.</p>
          ) : (
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {courses.map((course, index) => (
                <Reveal key={course.slug} delayMs={index * 70}>
                  <article className="h-full">
                    <div className="relative mb-4 aspect-[4/3] overflow-hidden organic-panel">
                      <Image
                        src={course.image}
                        alt={course.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <span className="sample-badge">{course.sampleNote}</span>
                    <h3 className="mt-3 text-xl font-bold">
                      <Link href={`/courses/${course.slug}`} className="hover:text-turquoise">
                        {course.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-muted">{course.shortDescription}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
          <div className="mt-8">
            <Button href="/courses" variant="secondary">
              همه دوره‌ها
            </Button>
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="فروشگاه"
              title="آثار منتخب"
              description="قیمت‌ها نمونه هستند و درگاه پرداخت در فاز بعد متصل می‌شود."
            />
          </Reveal>
          {featuredProducts.length === 0 ? (
            <p className="mt-10 text-muted">فعلاً محصولی در فروشگاه منتشر نشده است.</p>
          ) : (
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product, index) => (
                <Reveal key={product.slug} delayMs={index * 60}>
                  <article>
                    <Link href={`/shop/${product.slug}`} className="group block">
                      <div className="relative mb-4 aspect-square overflow-hidden organic-panel">
                        <Image
                          src={product.image}
                          alt={product.alt}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-[1.03]"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      </div>
                      <h3 className="text-lg font-bold group-hover:text-turquoise">{product.title}</h3>
                    </Link>
                    <p className="mt-1 text-sm text-muted">
                      {formatPlaceholderPrice(product.priceToman)}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
          <div className="mt-8">
            <Button href="/shop" variant="primary">
              ورود به فروشگاه
            </Button>
          </div>
        </Container>
      </section>

      <section className="section-space bg-[#efe9dc]/45">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="نمونه کارها"
              title="نگاهی به فرم و رنگ"
              description="گزیده‌ای از آثار و لحظه‌های فرآیند ساخت."
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {teaserPortfolio.map((item, index) => (
              <Reveal key={item.id} delayMs={index * 50} className={index === 0 ? "col-span-2 row-span-2" : ""}>
                <Link href="/portfolio" className="relative block aspect-square overflow-hidden organic-panel">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Button href="/portfolio" variant="secondary">
              مشاهده همه
            </Button>
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="چرا اینجا؟"
              title="یادگیری آرام، ساخت واقعی"
              description="سه دلیل نمونه برای شروع مسیر سرامیک در معبد رنگ."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {whyPoints.map((point, index) => (
              <Reveal key={point.title} delayMs={index * 80}>
                <div className="text-center">
                  <div
                    aria-hidden
                    className="mx-auto mb-5 h-16 w-16 bg-turquoise/15"
                    style={{ borderRadius: "45% 55% 50% 50% / 55% 45% 55% 45%" }}
                  />
                  <h3 className="text-xl font-bold">{point.title}</h3>
                  <p className="mt-2 text-muted">{point.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="نظر هنرجویان"
              title="تجربه‌های نمونه"
              description="این بخش حاوی نظرات نمونه است و به‌عنوان محتوای قابل ویرایش علامت‌گذاری شده."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.id} delayMs={index * 70}>
                <blockquote className="h-full border-r-2 border-turquoise/40 pr-5">
                  <span className="sample-badge">{item.sampleLabel}</span>
                  <p className="mt-4 leading-8 text-charcoal/90">«{item.quote}»</p>
                  <footer className="mt-4 text-sm text-muted">
                    {item.name} — {item.role}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-space pt-0">
        <Container>
          <Reveal>
            <div className="organic-panel relative overflow-hidden bg-turquoise px-8 py-12 text-white sm:px-12">
              <div
                aria-hidden
                className="absolute -start-10 -top-10 h-40 w-40 bg-white/10"
                style={{ borderRadius: "60% 40% 55% 45%" }}
              />
              <div className="relative max-w-2xl">
                <h2 className="text-3xl font-bold sm:text-4xl">آماده شروع هستید؟</h2>
                <p className="mt-3 text-white/85">
                  کارگاه حضوری رزرو کنید، دوره آنلاین ببینید، یا برای پرسش‌ها پیام بگذارید.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    href="/workshops"
                    variant="secondary"
                    className="border-white text-white hover:bg-white/10"
                  >
                    درخواست کارگاه
                  </Button>
                  <Button href="/contact" variant="ghost" className="text-white hover:border-white/40">
                    تماس با ما
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-border bg-[#efe9dc]/60 py-10">
        <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold">نوار تماس سریع</p>
            <p className="text-sm text-muted">
              {siteSettings.email} · {siteSettings.phone}
            </p>
          </div>
          <Button href="/contact" variant="primary">
            فرم تماس
          </Button>
        </Container>
      </section>
    </>
  );
}