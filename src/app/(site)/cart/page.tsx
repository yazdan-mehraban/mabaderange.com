import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { CartPageClient } from "@/components/shop/CartPageClient";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "بررسی سبد خرید آثار دست‌ساز معبد رنگ. درگاه پرداخت در فاز بعد متصل می‌شود.",
  alternates: { canonical: "/cart" },
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <section className="section-space">
      <Container narrow>
        <SectionHeading
          as="h1"
          eyebrow="فروشگاه"
          title="سبد خرید"
          description="محتوای سبد روی دستگاه شما ذخیره می‌شود. پرداخت واقعی هنوز فعال نیست."
        />
        <div className="mt-10">
          <CartPageClient />
        </div>
      </Container>
    </section>
  );
}
