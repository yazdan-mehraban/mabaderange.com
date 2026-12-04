export const siteConfig = {
  nameFa: "معبد رنگ",
  nameEn: "Mabade Rang",
  tagline: "آتلیه سرامیک و آموزش هنر خاک",
  description:
    "آتلیه معبد رنگ — کارگاه‌های حضوری سرامیک، دوره‌های آنلاین، و آثار دست‌ساز سفالی. نمونه محتوای قابل ویرایش.",
  url: "https://mabaderang.com",
  locale: "fa_IR",
  emailPlaceholder: "ایمیل تماس به‌زودی اعلام می‌شود",
  phonePlaceholder: "شماره تماس به‌زودی اعلام می‌شود",
  addressPlaceholder: "آدرس استودیو به‌زودی اعلام می‌شود",
  social: {
    instagram: "#",
    telegram: "#",
  },
  nav: [
    { href: "/", label: "خانه" },
    { href: "/about", label: "درباره هنرمند" },
    { href: "/workshops", label: "آموزشگاه" },
    { href: "/courses", label: "دوره‌های آنلاین" },
    { href: "/shop", label: "فروشگاه" },
    { href: "/blog", label: "وبلاگ" },
    { href: "/contact", label: "تماس با ما" },
  ],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
