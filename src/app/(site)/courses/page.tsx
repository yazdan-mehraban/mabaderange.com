import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mapCourseForDisplay } from "@/lib/data/mappers";
import { getPublishedCourses } from "@/lib/data/public";

export const instant = false;

export const metadata: Metadata = {
  title: "دوره‌های آنلاین",
  description:
    "دوره‌های آنلاین سرامیک معبد رنگ؛ چرخ، لعاب و تمرین استودیویی. شهریه‌ها نمونه و به‌زودی اعلام می‌شوند.",
  alternates: { canonical: "/courses" },
};

export default async function CoursesPage() {
  await connection();
  const rows = await getPublishedCourses();
  const courses = rows.map(mapCourseForDisplay);

  return (
    <section className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            as="h1"
            eyebrow="آموزش"
            title="دوره‌های آنلاین"
            description="مسیرهای یادگیری از راه دور. محتوای جلسات و شهریه از پنل مدیریت قابل ویرایش است."
          />
        </Reveal>

        {courses.length === 0 ? (
          <p className="mt-12 text-muted">هنوز دوره منتشرشده‌ای ثبت نشده است.</p>
        ) : (
          <div className="mt-12 grid gap-10">
            {courses.map((course, index) => (
              <Reveal key={course.slug} delayMs={index * 50}>
                <article className="grid items-center gap-6 border-b border-border pb-10 lg:grid-cols-[1fr_1.2fr]">
                  <div className="relative aspect-[4/3] overflow-hidden organic-panel">
                    <Image
                      src={course.image}
                      alt={course.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      priority={index === 0}
                    />
                  </div>
                  <div>
                    <span className="sample-badge">{course.sampleNote}</span>
                    <h2 className="mt-3 text-2xl font-bold">
                      <Link href={`/courses/${course.slug}`} className="hover:text-turquoise">
                        {course.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm text-olive">
                      {course.level} · {course.duration} · {course.format}
                    </p>
                    <p className="mt-3 text-muted">{course.shortDescription}</p>
                    <p className="mt-3 text-sm font-medium">{course.priceLabel}</p>
                    <Button href={`/courses/${course.slug}`} variant="secondary" className="mt-5">
                      جزئیات دوره
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
