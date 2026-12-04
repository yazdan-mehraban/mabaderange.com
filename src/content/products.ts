export type Product = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  alt: string;
  category: string;
  /** Placeholder price in toman; null = coming soon */
  priceToman: number | null;
  featured?: boolean;
  sampleNote: string;
};

export const products: Product[] = [
  {
    slug: "vase-turquoise",
    title: "گلدان فیروزه‌ای",
    shortDescription: "فرم نرم و لعاب فیروزه‌ای برای فضای آرام خانه.",
    description:
      "این گلدان دست‌ساز با فرم ارگانیک و لعاب فیروزه‌ای ساخته شده است. توضیحات محصول نمونه محتوای قابل ویرایش است و ابعاد، موجودی و قیمت نهایی بعداً تکمیل می‌شود.",
    image: "/images/products/product-vase-turquoise-01.jpg",
    alt: "گلدان سرامیکی فیروزه‌ای دست‌ساز",
    category: "گلدان",
    priceToman: 1850000,
    featured: true,
    sampleNote: "نمونه محصول قابل ویرایش",
  },
  {
    slug: "bowls-set",
    title: "مجموعه کاسه‌های خاکی",
    shortDescription: "کاسه‌هایی با بافت طبیعی برای میز روزمره.",
    description:
      "مجموعه کاسه‌های سرامیکی با رنگ‌های خاکی و لبه‌های نرم. این متن نمونه است و جزئیات واقعی مجموعه بعداً اضافه می‌شود.",
    image: "/images/products/products-bowls-01.jpg",
    alt: "مجموعه کاسه‌های سرامیکی با رنگ خاکی",
    category: "کاسه",
    priceToman: 2400000,
    featured: true,
    sampleNote: "نمونه محصول قابل ویرایش",
  },
  {
    slug: "cup-olive",
    title: "فنجان زیتونی",
    shortDescription: "فنجان با لعاب زیتونی برای نوشیدنی‌های گرم.",
    description:
      "فنجان سرامیکی با فرم جمع‌وجور و لعاب زیتونی. قیمت و مشخصات فنی به‌صورت نمونه درج شده‌اند.",
    image: "/images/products/product-cup-olive-01.jpg",
    alt: "فنجان سرامیکی با لعاب زیتونی",
    category: "فنجان",
    priceToman: 680000,
    featured: true,
    sampleNote: "نمونه محصول قابل ویرایش",
  },
  {
    slug: "bottles-pair",
    title: "جفت بطری تزئینی",
    shortDescription: "فرم‌های کشیده برای دکوراسیون مینیمال.",
    description:
      "جفت بطری سرامیکی تزئینی با فرم کشیده. این آیتم نمونه است و جزئیات فروش به‌زودی تکمیل می‌شود.",
    image: "/images/products/product-bottles-01.jpg",
    alt: "جفت بطری سرامیکی تزئینی",
    category: "دکوری",
    priceToman: null,
    featured: true,
    sampleNote: "نمونه محصول قابل ویرایش — قیمت به‌زودی",
  },
  {
    slug: "collection-shelf",
    title: "چیدمان مجموعه سفال",
    shortDescription: "نگاهی به تنوع فرم‌ها و لعاب‌های آتلیه.",
    description:
      "این آیتم نماینده‌ای از مجموعه آثار آتلیه است و برای نمایش تنوع فرم‌ها در فروشگاه نمونه قرار گرفته است.",
    image: "/images/products/products-collection-01.jpg",
    alt: "چیدمان متنوع آثار سرامیکی روی قفسه",
    category: "مجموعه",
    priceToman: null,
    sampleNote: "نمونه محصول قابل ویرایش",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
