import type { Metadata } from "next";
import Image from "next/image";
import { connection } from "next/server";
import { WorkshopInquiryForm } from "@/components/forms/WorkshopInquiryForm";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/content/faqs";
import { portfolioItems } from "@/content/portfolio";
import { workshopsIntro } from "@/content/workshops";
import { mapWorkshopForDisplay } from "@/lib/data/mappers";
import { getPublishedWorkshops } from "@/lib/data/public";

export const instant = false;

export const metadata: Metadata = {
  title: "کارگاه‌های حضوری",
  description:
    "آشنایی با کارگاه‌های حضوری سرامیک و سفالگری در آتلیه معبد رنگ. زمان‌بندی و ظرفیت‌ها از پنل مدیریت قابل ویرایش‌اند.",
  alternates: { canonical: "/workshops" },
};

const paths = [
  {
    title: "مسیر مبتدی",
    text: "آشنایی با گل، مرکز‌کردن روی چرخ و ساخت فرم‌های ساده روزمره.",
  },
  {
    title: "مسیر پیشرفته",
    text: "تمرکز بر دقت فرم، لعاب‌کاری و پرداخت قطعات پیچیده‌تر.",
  },
];

export default async function WorkshopsPage() {
  await connection();
  const workshopRows = await getPublishedWorkshops();
  const workshops = workshopRows.map(mapWorkshopForDisplay);

  const studentGallery = portfolioItems.filter((p) =>
    ["فرآیند", "استودیو", "کاسه"].includes(p.category),
  );

  return (
    <>
      <section className="section-space pb-8">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="آموزش حضوری"
              title={workshopsIntro.title}
              description={workshopsIntro.lead}
            />
            <div className="mt-8">
              <Button href="#inquiry" variant="primary">
                درخواست مشاوره ثبت‌نام
              </Button>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <div className="organic-panel relative aspect-[16/11] overflow-hidden">
              <Image
                src={workshopsIntro.image}
                alt={workshopsIntro.alt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-space bg-[#efe9dc]/40">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="تجربه یادگیری"
              title="در کارگاه چه می‌گذرد؟"
              description="فضایی آرام برای تمرین دست، مشاهده فرآیند و ساخت اولین قطعات."
            />
          </Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {paths.map((path, index) => (
              <Reveal key={path.title} delayMs={index * 70}>
                <div className="border-t border-turquoise/25 pt-5">
                  <h3 className="text-xl font-bold text-turquoise">{path.title}</h3>
                  <p className="mt-3 text-muted">{path.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="دسته‌بندی‌ها" title="کارگاه‌های منتشرشده" />
          </Reveal>
          {workshops.length === 0 ? (
            <p className="mt-10 text-muted">فعلاً کارگاهی منتشر نشده است.</p>
          ) : (
            <div className="mt-10 space-y-12">
              {workshops.map((workshop, index) => (
                <Reveal key={workshop.id} delayMs={index * 50}>
                  <article className="grid items-center gap-8 lg:grid-cols-2">
                    <div
                      className={`relative aspect-[16/11] overflow-hidden rounded-[1.6rem] ${
                        index % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <Image
                        src={workshop.image}
                        alt={workshop.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                    <div>
                      <p className="sample-badge mb-3">{workshop.sampleNote}</p>
                      <h3 className="text-2xl font-bold">{workshop.title}</h3>
                      <p className="mt-3 text-muted">{workshop.summary}</p>
                      {workshop.details.length > 0 ? (
                        <ul className="mt-4 space-y-2 text-sm text-muted">
                          {workshop.details.map((detail) => (
                            <li key={detail}>• {detail}</li>
                          ))}
                        </ul>
                      ) : null}
                      <p className="mt-4 text-sm text-olive">{workshop.scheduleNote}</p>
                      <p className="text-sm text-olive">{workshop.capacityNote}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="section-space bg-surface/60">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="گالری هنرجویی"
              title="فضا و لحظه‌های کارگاه"
              description="تصاویر نمونه از فضای تمرین و فرآیند ساخت."
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
            {studentGallery.map((item) => (
              <div key={item.id} className="relative aspect-square overflow-hidden rounded-[1.2rem]">
                <Image src={item.image} alt={item.alt} fill className="object-cover" sizes="33vw" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container narrow>
          <Reveal>
            <SectionHeading eyebrow="پرسش‌های پرتکرار" title="سوالات متداول کارگاه" />
          </Reveal>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.id}
                className="group rounded-[1.1rem] border border-border bg-surface/80 px-5 py-4"
              >
                <summary className="cursor-pointer list-none font-semibold marker:content-none">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section id="inquiry" className="section-space bg-[#efe9dc]/45">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="ثبت‌نام و مشاوره"
              title="درخواست شرکت در کارگاه"
              description="فرم زیر درخواست شما را در سامانه ثبت می‌کند و تیم معبد رنگ برای هماهنگی با شما تماس می‌گیرد."
            />
            <Button href="/contact" variant="ghost" className="mt-6 w-fit">
              یا از صفحه تماس بنویسید
            </Button>
          </Reveal>
          <Reveal delayMs={80}>
            <WorkshopInquiryForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}