import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Container } from "@/components/layout/Container";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mapProductForDisplay } from "@/lib/data/mappers";
import { getPublishedProductBySlug, getPublishedProducts } from "@/lib/data/public";
import { formatPlaceholderPrice } from "@/lib/format";

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/shop/[slug]">): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const row = await getPublishedProductBySlug(slug);
  if (!row) {
    return { title: "محصول یافت نشد" };
  }
  const product = mapProductForDisplay(row);
  return {
    title: product.title,
    description: product.shortDescription,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title: product.title,
      description: product.shortDescription,
      images: [{ url: product.image, alt: product.alt }],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps<"/shop/[slug]">) {
  await connection();
  const { slug } = await params;
  const row = await getPublishedProductBySlug(slug);
  if (!row) notFound();
  const product = mapProductForDisplay(row);

  const allRows = await getPublishedProducts();
  const related = allRows
    .map(mapProductForDisplay)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return (
    <section className="section-space">
      <Container>
        <p className="mb-6 text-sm text-muted">
          <Link href="/shop" className="text-link">
            فروشگاه
          </Link>{" "}
          / {product.title}
        </p>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-square overflow-hidden rounded-[1.75rem] bg-beige/25">
            <Image
              src={product.image}
              alt={product.alt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <p className="sample-badge mb-4">{product.sampleNote}</p>
            <SectionHeading as="h1" title={product.title} description={product.shortDescription} />
            <p className="mt-4 text-lg font-semibold text-turquoise">
              {formatPlaceholderPrice(product.priceToman)}
            </p>
            <p className="mt-2 text-sm text-muted">دسته: {product.category}</p>
            <p className="prose-fa mt-6 text-muted">{product.description}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <AddToCartButton
                slug={product.slug}
                title={product.title}
                image={product.image}
                priceToman={product.priceToman}
              />
              <Button href="/cart" variant="secondary">
                مشاهده سبد
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted">
              پرداخت آنلاین هنوز متصل نیست؛ سبد خرید برای آماده‌سازی معماری فروش فعال است.
            </p>
          </div>
        </div>

        {related.length > 0 ? (
          <div className="mt-20">
            <h2 className="mb-8 text-2xl font-bold">آثار مرتبط</h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/shop/${item.slug}`} className="group block">
                  <div className="relative aspect-square overflow-hidden rounded-[1.3rem]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      sizes="33vw"
                    />
                  </div>
                  <h3 className="mt-3 font-bold">{item.title}</h3>
                  <p className="text-sm text-muted">{formatPlaceholderPrice(item.priceToman)}</p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}