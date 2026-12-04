export type Workshop = {
  id: string;
  title: string;
  summary: string;
  details: string[];
  image: string;
  alt: string;
  scheduleNote: string;
  capacityNote: string;
  sampleNote: string;
};

export const workshopsIntro = {
  title: "کارگاه‌های حضوری سرامیک",
  lead: "تجربه لمس خاک، کار روی چرخ و آشنایی با فرآیند ساخت در فضای آتلیه. زمان‌بندی و ظرفیت‌ها نمونه محتوای قابل ویرایش هستند.",
  image: "/images/workshop/workshop-space-01.jpg",
  alt: "فضای کارگاه سرامیک با میز کار و ابزار",
} as const;

export const workshops: Workshop[] = [
  {
    id: "w1",
    title: "کارگاه یک‌روزه آشنایی",
    summary: "آشنایی با گل، مرکز‌کردن روی چرخ و ساخت یک فرم ساده.",
    details: [
      "مناسب مبتدیان",
      "مدت نمونه: یک جلسه نیم‌روزه",
      "خروجی: یک قطعه تمرینی (جزئیات پخت بعداً اعلام می‌شود)",
    ],
    image: "/images/process/process-hands-wheel-01.jpg",
    alt: "کار روی چرخ در کارگاه حضوری",
    scheduleNote: "زمان‌بندی نمونه — به‌زودی",
    capacityNote: "ظرفیت نمونه — محدود",
    sampleNote: "نمونه کارگاه قابل ویرایش",
  },
  {
    id: "w2",
    title: "کارگاه لعاب و پرداخت",
    summary: "تمرکز بر لایه‌گذاری لعاب، بافت و آماده‌سازی برای پخت.",
    details: [
      "پیشنهاد برای علاقه‌مندان با تجربه اولیه",
      "مدت نمونه: یک تا دو جلسه",
      "تمرین روی نمونه‌های کوچک",
    ],
    image: "/images/process/process-glazing-01.jpg",
    alt: "تمرین لعاب در کارگاه",
    scheduleNote: "زمان‌بندی نمونه — به‌زودی",
    capacityNote: "ظرفیت نمونه — محدود",
    sampleNote: "نمونه کارگاه قابل ویرایش",
  },
  {
    id: "w3",
    title: "کارگاه گروهی / خصوصی",
    summary: "جلسات قابل تنظیم برای گروه دوستانه، تیم‌ها یا آموزش خصوصی.",
    details: [
      "موضوع و سطح با هماهنگی تعیین می‌شود",
      "مناسب مناسبت‌ها و تجربه‌های گروهی",
      "درخواست از طریق فرم تماس یا فرم کارگاه",
    ],
    image: "/images/workshop/workshop-space-01.jpg",
    alt: "فضای آماده برای کارگاه گروهی",
    scheduleNote: "هماهنگی موردی",
    capacityNote: "بر اساس درخواست",
    sampleNote: "نمونه کارگاه قابل ویرایش",
  },
];
