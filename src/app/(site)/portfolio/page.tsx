import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioItems } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "نمونه کارها",
  description:
    "گالری آثار سرامیکی، فضای استودیو و فرآیند ساخت در آتلیه معبد رنگ. تصاویر نمونه و قابل جایگزینی‌اند.",
  alternates: { canonical: "/portfolio" },
};

const categories = Array.from(new Set(portfolioItems.map((item) => item.category)));

export default function PortfolioPage() {
  return (
    <section className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            as="h1"
            eyebrow="گالری"
            title="نمونه کارها و فضای آتلیه"
            description="مجموعه‌ای از فرم‌های دست‌ساز، جزئیات فرآیند و فضای کار. همه تصاویر برای برند معبد رنگ تولید شده‌اند و محتوای متنی نمونه است."
          />
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <span key={category} className="sample-badge">
              {category}
            </span>
          ))}
        </div>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {portfolioItems.map((item, index) => (
            <Reveal key={item.id} delayMs={(index % 3) * 50} className="mb-4 break-inside-avoid">
              <figure className="overflow-hidden rounded-[1.35rem] bg-beige/20">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <figcaption className="space-y-1 px-4 py-4">
                  <p className="text-xs text-olive">{item.category}</p>
                  <h2 className="text-lg font-bold">{item.title}</h2>
                  <p className="text-sm text-muted">{item.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
