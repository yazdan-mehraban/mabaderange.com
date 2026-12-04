export type Course = {
  slug: string;
  title: string;
  level: string;
  duration: string;
  format: string;
  shortDescription: string;
  description: string;
  curriculum: string[];
  outcomes: string[];
  image: string;
  alt: string;
  priceLabel: string;
  sampleNote: string;
};

export const courses: Course[] = [
  {
    slug: "beginner-wheel",
    title: "آشنایی با چرخ سفالگری",
    level: "مقدماتی",
    duration: "۶ جلسه نمونه",
    format: "آنلاین — ویدیو و تمرین",
    shortDescription: "از آماده‌سازی گل تا اولین فرم‌های متقارن روی چرخ.",
    description:
      "این دوره آنلاین مقدماتی برای کسانی طراحی شده که می‌خواهند با اصول کار روی چرخ آشنا شوند. محتوای جلسات نمونه و قابل ویرایش است.",
    curriculum: [
      "جلسه ۱: آشنایی با ابزار و آماده‌سازی گل",
      "جلسه ۲: مرکز‌کردن روی چرخ",
      "جلسه ۳: کشیدن دیواره و کنترل ارتفاع",
      "جلسه ۴: ساخت کاسه ساده",
      "جلسه ۵: پرداخت لبه‌ها و خشک‌کردن",
      "جلسه ۶: جمع‌بندی و برنامه تمرین شخصی",
    ],
    outcomes: [
      "آشنایی با ابزار و آماده‌سازی گل",
      "تمرین مرکز‌کردن و کشیدن دیواره",
      "ساخت چند فرم ساده روزمره",
    ],
    image: "/images/courses/course-thumb-wheel-01.jpg",
    alt: "تمرین روی چرخ سفالگری",
    priceLabel: "شهریه نمونه — به‌زودی",
    sampleNote: "نمونه دوره قابل ویرایش",
  },
  {
    slug: "glaze-basics",
    title: "مبانی لعاب و رنگ",
    level: "متوسط",
    duration: "۴ جلسه نمونه",
    format: "آنلاین — ویدیو و راهنمای تمرین",
    shortDescription: "شناخت لایه‌های لعاب، بافت و تاثیر پخت بر رنگ.",
    description:
      "دوره‌ای برای شناخت پایه‌ای لعاب‌ها، ترکیب رنگ و آزمایش روی نمونه‌های کوچک. جزئیات سرفصل‌ها نمونه محتوای قابل ویرایش است.",
    curriculum: [
      "جلسه ۱: انواع لعاب پایه و ایمنی کار",
      "جلسه ۲: لایه‌گذاری و بافت",
      "جلسه ۳: آزمایش رنگ روی نمونه‌های کوچک",
      "جلسه ۴: خواندن نتایج پخت و ثبت مشاهدات",
    ],
    outcomes: [
      "آشنایی با انواع لعاب پایه",
      "آزمایش بافت و لایه",
      "ثبت نتایج پخت به‌صورت منظم",
    ],
    image: "/images/courses/course-thumb-basics-01.jpg",
    alt: "لعاب‌کاری ظرف سرامیکی",
    priceLabel: "شهریه نمونه — به‌زودی",
    sampleNote: "نمونه دوره قابل ویرایش",
  },
  {
    slug: "studio-practice",
    title: "تمرین استودیویی از راه دور",
    level: "همه سطوح",
    duration: "۸ هفته نمونه",
    format: "آنلاین — بازخورد دوره‌ای",
    shortDescription: "مسیر تمرین شخصی با راهنمایی و بازخورد تصویری.",
    description:
      "برنامه‌ای انعطاف‌پذیر برای ادامه تمرین در خانه یا استودیوی شخصی، با ارسال تصویر آثار و دریافت بازخورد. این متن نمونه است.",
    curriculum: [
      "هفته ۱–۲: تنظیم فضای کار و برنامه تمرین",
      "هفته ۳–۴: تمرکز روی فرم‌های پایه",
      "هفته ۵–۶: پرداخت و آماده‌سازی سطح",
      "هفته ۷–۸: بازخورد تصویری و جمع‌بندی مسیر شخصی",
    ],
    outcomes: [
      "تنظیم برنامه تمرین هفتگی",
      "ثبت فرآیند ساخت",
      "بهبود تدریجی فرم و پرداخت",
    ],
    image: "/images/studio/studio-interior-01.jpg",
    alt: "فضای داخلی استودیو سرامیک",
    priceLabel: "شهریه نمونه — به‌زودی",
    sampleNote: "نمونه دوره قابل ویرایش",
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}
