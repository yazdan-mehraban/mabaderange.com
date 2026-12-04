import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { artist } from "@/content/artist";
import { portfolioItems } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "درباره هنرمند",
  description:
    "آشنایی با آتلیه معبد رنگ، فلسفه کار با خاک و فرآیند ساخت سرامیک دست‌ساز. نمونه محتوای قابل ویرایش.",
  alternates: { canonical: "/about" },
};

const highlights = [
  {
    title: "آتلیه آموزشی",
    text: "فضایی برای کارگاه‌های حضوری و تمرین‌های هدایت‌شده — جزئیات نمونه.",
  },
  {
    title: "فرم‌های روزمره",
    text: "تمرکز بر اشیاء کاربردی با حس دست‌ساز و لعاب‌های خاکی.",
  },
  {
    title: "مسیر آنلاین",
    text: "آماده‌سازی دوره‌های از راه دور برای ادامه یادگیری خارج از آتلیه.",
  },
];

export default function AboutPage() {
  const gallery = portfolioItems.slice(0, 4);

  return (
    <>
      <section className="section-space pb-10">
        <Container className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="درباره"
              title={artist.name}
              description={artist.shortBio}
            />
            <p className="mt-4 sample-badge">{artist.nameNote}</p>
          </Reveal>
          <Reveal delayMs={80}>
            <div className="organic-panel relative aspect-[4/5] overflow-hidden">
              <Image
                src={artist.portraitImage}
                alt="فضای استودیو و آثار سرامیکی"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-[var(--section-space)]">
        <Container narrow className="prose-fa">
          <Reveal>
            <h2 className="mb-4 text-2xl font-bold">بیوگرافی</h2>
            {artist.longBio.map((paragraph) => (
              <p key={paragraph} className="text-muted">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="section-space bg-[#efe9dc]/40">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="فلسفه"
              title="هنر خاک، رنگ و صبر"
              description="سه اصل ساده که مسیر کار در آتلیه را شکل می‌دهند."
            />
          </Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {artist.values.map((value, index) => (
              <Reveal key={value.title} delayMs={index * 70}>
                <div className="border-t border-olive/30 pt-5">
                  <h3 className="text-xl font-bold text-olive">{value.title}</h3>
                  <p className="mt-3 text-muted">{value.text}</p>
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
              eyebrow="فرآیند"
              title="از گل تا پخت"
              description="نگاهی کوتاه به مراحل ساخت؛ تصاویر و توضیحات نمونه هستند."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {artist.processImages.map((image, index) => (
              <Reveal key={image.src} delayMs={index * 60}>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-muted">{image.alt}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-space bg-surface/60">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="مسیر حرفه‌ای"
              title="نکات برجسته (نمونه)"
              description="این بخش برای دستاوردها و نمایشگاه‌های واقعی آماده شده و فعلاً محتوای نمونه دارد."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {highlights.map((item, index) => (
              <Reveal key={item.title} delayMs={index * 60}>
                <article className="rounded-[1.4rem] border border-border bg-off-white/70 p-6">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm text-muted">{item.text}</p>
                  <p className="mt-4 sample-badge">نمونه محتوای قابل ویرایش</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="گالری شخصی" title="نمونه‌هایی از آثار و فضای کار" />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {gallery.map((item) => (
              <div key={item.id} className="relative aspect-square overflow-hidden rounded-[1.2rem]">
                <Image src={item.image} alt={item.alt} fill className="object-cover" sizes="25vw" />
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/portfolio" variant="secondary">
              مشاهده همه آثار
            </Button>
            <Button href="/contact" variant="primary">
              ارتباط با آتلیه
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
