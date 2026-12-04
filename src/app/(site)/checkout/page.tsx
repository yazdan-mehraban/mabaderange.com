import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { CheckoutForm } from "@/components/shop/CheckoutForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "تسویه حساب",
  description:
    "آماده‌سازی فرم ارسال سفارش. درگاه پرداخت و ثبت سفارش واقعی در فاز بعد اضافه می‌شود.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <section className="section-space">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <SectionHeading
          as="h1"
          eyebrow="سفارش"
          title="تسویه حساب (نسخه اولیه)"
          description="این صفحه معماری آینده پرداخت را آماده می‌کند. فعلاً فقط اطلاعات ارسال به‌صورت آزمایشی دریافت می‌شود و هیچ پرداختی انجام نمی‌گیرد."
        />
        <CheckoutForm />
      </Container>
    </section>
  );
}
