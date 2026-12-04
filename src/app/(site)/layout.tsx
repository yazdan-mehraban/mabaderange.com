import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { CartProvider } from "@/components/shop/CartProvider";

function FooterFallback() {
  return (
    <footer className="mt-auto border-t border-border bg-[#efe9dc]">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-muted">در حال بارگذاری...</div>
    </footer>
  );
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <JsonLd />
      <Header />
      <main className="flex-1">{children}</main>
      <Suspense fallback={<FooterFallback />}>
        <Footer />
      </Suspense>
    </CartProvider>
  );
}
