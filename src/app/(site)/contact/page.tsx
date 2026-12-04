import type { Metadata } from "next";
import { connection } from "next/server";
import { ContactForm } from "@/components/forms/ContactForm";
import { WorkshopInquiryForm } from "@/components/forms/WorkshopInquiryForm";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublicSiteSettings } from "@/lib/data/public";

export const instant = false;

export const metadata: Metadata = {
  title: "تماس",
  description:
    "فرم تماس و درخواست کارگاه آتلیه معبد رنگ. پیام‌ها در پنل مدیریت ثبت می‌شوند.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  await connection();
  const settings = await getPublicSiteSettings();

  return (
    <>
      <section className="section-space pb-8">
        <Container>
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="ارتباط"
              title="با آتلیه در تماس باشید"
              description="برای پرسش عمومی، سفارش آثار یا درخواست کارگاه از فرم‌های زیر استفاده کنید. پیام‌ها مستقیم در پنل مدیریت معبد رنگ ذخیره می‌شوند."
            />
          </Reveal>
        </Container>
      </section>

      <section className="pb-[var(--section-space)]">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="space-y-6 rounded-[1.6rem] border border-border bg-surface/70 p-6 sm:p-8">
              <h2 className="text-xl font-bold">اطلاعات تماس</h2>
              <p className="text-sm text-muted">
                این مقادیر از تنظیمات پنل مدیریت خوانده می‌شوند و قابل ویرایش‌اند.
              </p>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-semibold">ایمیل</dt>
                  <dd className="text-muted">{settings.email}</dd>
                </div>
                <div>
                  <dt className="font-semibold">تلفن</dt>
                  <dd className="text-muted">{settings.phone}</dd>
                </div>
                <div>
                  <dt className="font-semibold">آدرس استودیو</dt>
                  <dd className="text-muted">{settings.address}</dd>
                </div>
                <div>
                  <dt className="font-semibold">شبکه‌های اجتماعی</dt>
                  <dd className="space-y-1 text-muted">
                    <p>
                      اینستاگرام:{" "}
                      <span dir="ltr">{settings.instagram || "—"}</span>
                    </p>
                    <p>
                      تلگرام: <span dir="ltr">{settings.telegram || "—"}</span>
                    </p>
                  </dd>
                </div>
              </dl>

              <div className="border-t border-border pt-5">
                <h3 className="font-semibold">موقعیت مکانی</h3>
                <p className="mt-2 text-sm text-muted">
                  بخش نقشه برای اتصال بعدی آماده شده است. تا اعلام آدرس دقیق روی نقشه،
                  فقط متن آدرس نمایش داده می‌شود.
                </p>
                <div className="mt-4 flex min-h-40 items-center justify-center rounded-[1.2rem] border border-dashed border-beige bg-beige/20 text-sm text-muted">
                  جای نقشه — به‌زودی
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="space-y-4">
              <h2 className="text-xl font-bold">فرم تماس عمومی</h2>
              <ContactForm />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-space bg-[#efe9dc]/45">
        <Container className="mx-auto max-w-2xl">
          <Reveal>
            <SectionHeading
              as="h2"
              eyebrow="کارگاه"
              title="درخواست ثبت‌نام کارگاه"
              description="زمان پیشنهادی و نوع کارگاه را بنویسید؛ درخواست در پنل مدیریت ثبت می‌شود."
            />
          </Reveal>
          <div className="mt-8">
            <WorkshopInquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}
