import Link from "next/link";
import { Camera, Send } from "lucide-react";
import { BrandWordmark } from "@/components/brand/BrandWordmark";
import { Container } from "@/components/layout/Container";
import { getPublicSiteSettings } from "@/lib/data/public";
import { siteConfig } from "@/lib/site";

export async function Footer() {
  const settings = await getPublicSiteSettings();

  return (
    <footer className="mt-auto border-t border-border bg-[#efe9dc]">
      <Container className="section-space grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-3">
          <BrandWordmark size="lg" />
          <p className="max-w-sm text-muted">{settings.tagline}</p>
        </div>

        <div>
          <p className="mb-3 font-semibold">صفحه‌ها</p>
          <ul className="space-y-2 text-sm text-muted">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-turquoise">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/portfolio" className="hover:text-turquoise">
                نمونه کارها
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2 text-sm text-muted">
          <p className="mb-3 font-semibold text-charcoal">ارتباط</p>
          <p>{settings.email}</p>
          <p>{settings.phone}</p>
          <p>{settings.address}</p>
          <div className="flex gap-3 pt-3">
            <a
              href={settings.instagram || "#"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-charcoal transition hover:border-turquoise hover:text-turquoise"
              aria-label="اینستاگرام معبد رنگ"
            >
              <Camera className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            </a>
            <a
              href={settings.telegram || "#"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-charcoal transition hover:border-turquoise hover:text-turquoise"
              aria-label="تلگرام معبد رنگ"
            >
              <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            </a>
          </div>
        </div>
      </Container>

      <div className="border-t border-border/80 py-4">
        <Container className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {settings.titleEn || siteConfig.nameEn} / {settings.titleFa || siteConfig.nameFa}
          </p>
          <p>محتوای سایت از پنل مدیریت معبد رنگ قابل ویرایش است.</p>
        </Container>
      </div>
    </footer>
  );
}
