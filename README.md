# معبد رنگ / Mabade Rang

سایت فارسی و راست‌به‌چپ آتلیه سرامیک **معبد رنگ** — ساخته‌شده با Next.js 16 و Tailwind CSS v4.

## اسکریپت‌ها

```bash
npm run dev    # توسعه محلی
npm run build  # بیلد تولید
npm run start  # اجرای بیلد
npm run lint   # ESLint
```

پس از `npm run dev` آدرس پیش‌فرض: [http://localhost:3000](http://localhost:3000)

## ساختار پروژه

```
src/
  app/                 # صفحات App Router + SEO (sitemap/robots)
  components/
    layout/            # Header, Footer, Container
    ui/                # Button, SectionHeading, Reveal
    forms/             # ContactForm, WorkshopInquiryForm
    shop/              # سبد خرید و تسویه
    seo/               # JSON-LD
  content/             # محتوای قابل ویرایش (typed modules)
  lib/                 # تنظیمات سایت و فرمت اعداد فارسی
public/images/         # تصاویر استودیو، محصولات، فرآیند، کارگاه
docs/ARCHITECTURE.md   # تصمیم‌های معماری و نقاط توسعه بعدی
```

## ویرایش محتوا

محتوای متنی و داده‌های نمونه در ماژول‌های TypeScript زیر `src/content/` نگهداری می‌شوند:

| فایل | موضوع |
|------|--------|
| `artist.ts` | بیوگرافی و ارزش‌های آتلیه |
| `products.ts` | محصولات فروشگاه |
| `courses.ts` | دوره‌های آنلاین |
| `workshops.ts` | کارگاه‌های حضوری |
| `portfolio.ts` | گالری نمونه کارها |
| `testimonials.ts` | نظرات نمونه |
| `faqs.ts` | پرسش‌های متداول |
| `blog.ts` | مقالات و دسته‌های وبلاگ |

مسیرهای وبلاگ: `/blog`، `/blog/[slug]`، `/blog/category/[category]`

نکات:

- متن‌های نمونه با برچسب‌هایی مثل «نمونه محتوای قابل ویرایش» مشخص شده‌اند.
- قیمت‌ها placeholder هستند و به‌عنوان قیمت قطعی نمایش داده نمی‌شوند.
- تنظیمات ناوبری و نام سایت در `src/lib/site.ts` است.
- تصاویر را در `public/images/...` قرار دهید و مسیرها را در ماژول محتوا به‌روز کنید.

## فروشگاه و سبد خرید

- سبد خرید در `localStorage` مرورگر ذخیره می‌شود (`CartProvider`).
- صفحه `/checkout` فقط معماری فرم ارسال را نشان می‌دهد؛ **درگاه پرداخت هنوز متصل نیست**.

## برند و جهت

- زبان: `fa`، جهت: `rtl`
- فونت: Vazirmatn (`next/font/google`، subset عربی)
- رنگ‌های اصلی: فیروزه‌ای `#287F80`، زیتونی `#657653`، پس‌زمینه `#F7F5EF`

## مستندات بیشتر

جزئیات معماری، Cache Components و نقاط اتصال ادمین/پرداخت در [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).
