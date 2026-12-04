import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mapCourseForDisplay } from "@/lib/data/mappers";
import { getPublishedCourseBySlug } from "@/lib/data/public";

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/courses/[slug]">): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const row = await getPublishedCourseBySlug(slug);
  if (!row) {
    return { title: "دوره یافت نشد" };
  }
  const course = mapCourseForDisplay(row);
  return {
    title: course.title,
    description: course.shortDescription,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      title: course.title,
      description: course.shortDescription,
      images: [{ url: course.image, alt: course.alt }],
    },
  };
}

export default async function CourseDetailPage({
  params,
}: PageProps<"/courses/[slug]">) {
  await connection();
  const { slug } = await params;
  const row = await getPublishedCourseBySlug(slug);
  if (!row) notFound();
  const course = mapCourseForDisplay(row);

  return (
    <section className="section-space">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="relative aspect-[4/3] overflow-hidden organic-panel">
          <Image
            src={course.image}
            alt={course.alt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div>
          <span className="sample-badge">{course.sampleNote}</span>
          <SectionHeading as="h1" className="mt-3" title={course.title} />
          <p className="mt-3 text-olive">
            {course.level} · {course.duration} · {course.format}
          </p>
          <p className="mt-4 leading-8 text-muted">{course.description}</p>
          <p className="mt-4 font-semibold">{course.priceLabel}</p>
          {course.curriculum.length > 0 ? (
            <>
              <h2 className="mt-8 text-lg font-bold">ساختار دوره</h2>
              <ol className="mt-3 list-decimal space-y-2 pr-5 text-muted">
                {course.curriculum.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </>
          ) : null}
          {course.outcomes.length > 0 ? (
            <>
              <h2 className="mt-8 text-lg font-bold">خروجی‌های یادگیری</h2>
              <ul className="mt-3 list-disc space-y-2 pr-5 text-muted">
                {course.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          ) : null}
          <p className="mt-6 text-sm text-muted">
            مدرس: {course.instructorName} — دسترسی ویدیویی و حساب هنرجو در فازهای بعدی اضافه می‌شود.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact" variant="primary">
              درخواست ثبت‌نام / پرسش
            </Button>
            <Button href="/courses" variant="ghost">
              بازگشت به دوره‌ها
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}