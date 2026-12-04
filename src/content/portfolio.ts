export type PortfolioItem = {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  category: string;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "p1",
    title: "فرم‌های فیروزه‌ای",
    caption: "نمونه کار — گلدان و فرم‌های نرم با لعاب فیروزه‌ای.",
    image: "/images/portfolio/product-vase-turquoise-01.jpg",
    alt: "گلدان سرامیکی فیروزه‌ای در نور طبیعی",
    category: "گلدان",
  },
  {
    id: "p2",
    title: "کاسه‌های روزمره",
    caption: "نمونه کار — مجموعه کاسه با بافت خاکی.",
    image: "/images/portfolio/products-bowls-01.jpg",
    alt: "کاسه‌های سرامیکی چیده شده روی سطح چوبی",
    category: "کاسه",
  },
  {
    id: "p3",
    title: "فنجان زیتونی",
    caption: "نمونه کار — فرم جمع‌وجور با لعاب زیتونی.",
    image: "/images/portfolio/product-cup-olive-01.jpg",
    alt: "فنجان سرامیکی زیتونی",
    category: "فنجان",
  },
  {
    id: "p4",
    title: "بطری‌های کشیده",
    caption: "نمونه کار — فرم‌های عمودی تزئینی.",
    image: "/images/portfolio/product-bottles-01.jpg",
    alt: "بطری‌های سرامیکی تزئینی",
    category: "دکوری",
  },
  {
    id: "p5",
    title: "مجموعه روی قفسه",
    caption: "نمونه کار — چیدمان آثار آتلیه.",
    image: "/images/portfolio/products-collection-01.jpg",
    alt: "چیدمان آثار سرامیکی",
    category: "مجموعه",
  },
  {
    id: "p6",
    title: "دست روی چرخ",
    caption: "نمونه کار — لحظه‌ای از فرآیند ساخت.",
    image: "/images/portfolio/process-hands-wheel-01.jpg",
    alt: "فرآیند شکل‌دهی روی چرخ سفالگری",
    category: "فرآیند",
  },
  {
    id: "p7",
    title: "لعاب‌کاری",
    caption: "نمونه کار — لایه‌گذاری رنگ پیش از پخت.",
    image: "/images/portfolio/process-glazing-01.jpg",
    alt: "فرآیند لعاب‌کاری",
    category: "فرآیند",
  },
  {
    id: "p8",
    title: "ابزار و نمونه‌ها",
    caption: "نمونه کار — میز کار و نمونه‌های لعاب.",
    image: "/images/portfolio/process-glaze-tools-01.jpg",
    alt: "ابزار لعاب و نمونه‌های رنگ",
    category: "استودیو",
  },
  {
    id: "p9",
    title: "فضای استودیو",
    caption: "نمونه کار — گوشه‌ای از آتلیه معبد رنگ.",
    image: "/images/portfolio/studio-interior-01.jpg",
    alt: "فضای داخلی استودیو سرامیک",
    category: "استودیو",
  },
];
