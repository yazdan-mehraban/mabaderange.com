import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mapProductForDisplay } from "@/lib/data/mappers";
import { getPublishedProducts } from "@/lib/data/public";
import { formatPlaceholderPrice } from "@/lib/format";

export const instant = false;

export const metadata: Metadata = {
  title: "فروشگاه",
  description:
    "آثار سرامیکی دست‌ساز آتلیه معبد رنگ. قیمت‌ها نمونه هستند و پرداخت آنلاین به‌زودی فعال می‌شود.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  await connection();
  const rows = await getPublishedProducts();
  const products = rows.map(mapProductForDisplay);

  return (
    <section className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            as="h1"
            eyebrow="فروشگاه"
            title="آثار دست‌ساز"
            description="سبد خرید آماده است؛ درگاه پرداخت در فاز بعد متصل می‌شود. قیمت‌ها برچسب نمونه دارند."
          />
        </Reveal>

        {products.length === 0 ? (
          <p className="mt-12 text-muted">هنوز محصول منتشرشده‌ای در فروشگاه نیست.</p>
        ) : (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.slug} delayMs={index * 50}>
                <article>
                  <Link href={`/shop/${product.slug}`} className="group block">
                    <div className="relative mb-4 aspect-square overflow-hidden organic-panel">
                      <Image
                        src={product.image}
                        alt={product.alt}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        priority={index < 2}
                      />
                    </div>
                    <span className="sample-badge">{product.sampleNote}</span>
                    <h2 className="mt-2 text-xl font-bold group-hover:text-turquoise">
                      {product.title}
                    </h2>
                  </Link>
                  <p className="mt-1 text-sm text-muted">{product.category}</p>
                  <p className="mt-1 font-medium">
                    {formatPlaceholderPrice(product.priceToman)}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
