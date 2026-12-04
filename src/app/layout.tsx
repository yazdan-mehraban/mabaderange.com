import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.nameFa} | ${siteConfig.nameEn}`,
    template: `%s | ${siteConfig.nameFa}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.nameEn,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.nameFa,
    title: `${siteConfig.nameFa} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero/hero-ceramics-banner-01.jpg",
        width: 1600,
        height: 900,
        alt: "آثار سرامیکی آتلیه معبد رنگ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.nameFa} | ${siteConfig.nameEn}`,
    description: siteConfig.description,
    images: ["/images/hero/hero-ceramics-banner-01.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} h-full antialiased`}>
      <body className="clay-texture flex min-h-full flex-col font-sans text-charcoal">
        {children}
      </body>
    </html>
  );
}
