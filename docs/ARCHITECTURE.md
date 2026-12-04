# معماری معبد رنگ (Mabade Rang)

## تصمیم‌های فنی

- **فریمورک:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- **رندر:** صفحات عمومی عمدتاً استاتیک/کش‌پذیر؛ سبد خرید و فرم‌ها Client Component
- **زبان:** فارسی، RTL کامل (`lang="fa"` / `dir="rtl"`)
- **فونت:** Vazirmatn از `next/font/google`
- **محتوا:** ماژول‌های تایپ‌شده در `src/content/` برای جایگزینی آسان بدون دست‌زدن به UI
- **سبد خرید:** `localStorage` از طریق `CartProvider` — بدون وابستگی به بک‌اند
- **فرم‌ها:** اعتبارسنجی سمت کلاینت + شبیه‌سازی ارسال (بدون API واقعی)
- **SEO:** Metadata API، `sitemap.ts`، `robots.ts`، JSON-LD پایه

## ساختار پوشه‌ها

```
src/
  app/           # مسیرها و metadata
  components/    # UI، layout، forms، shop، seo
  content/       # دادهٔ قابل ویرایش
  lib/           # تنظیمات سایت و فرمت اعداد فارسی
public/images/   # دارایی‌های تصویری بهینه‌شده برای وب
docs/            # مستندات فنی
```

## نقاط یکپارچه‌سازی آینده

| قابلیت | وضعیت فعلی | مسیر پیشنهادی |
| --- | --- | --- |
| درگاه پرداخت | فقط UI تسویه | Route Handler + provider + سفارش در DB |
| حساب هنرجو / دسترسی دوره | ندارد | Auth + entitlement روی `/courses/[slug]` |
| پنل ادمین | ندارد | `/admin` جدا با مدیریت محصول/دوره/کارگاه/گالری |
| ایمیل/پیامک فرم‌ها | شبیه‌سازی | Server Action + سرویس ایمیل |
| نقشه تماس | Placeholder | Embed پس از اعلام آدرس واقعی |
| CMS محتوا | فایل‌های TS | Headless CMS یا DB با همان قرارداد داده |

## وبلاگ

- داده در `src/content/blog.ts` (مقاله، دسته، وضعیت draft/published، SEO fields)
- مسیرها: `/blog`، `/blog/[slug]`، `/blog/category/[category]`
- فقط مقالات `published` ایندکس و در sitemap می‌آیند
- JSON-LD نوع Article و BreadcrumbList در صفحات مقاله

## برند

- نام نمایشی فارسی رسمی: **معبد رنگ**
- نام انگلیسی: Mabade Rang
- دامنه فنی: mabaderang.com
- نشان فعلی: وردمارک تایپوگرافی موقت (`BrandWordmark`) — لوگوی رسمی تأییدشده موجود نیست

## محدودیت‌های عمدی فاز اول

- بدون ادعای قیمت/موجودی/آدرس/گواهی واقعی
- بدون پرداخت زنده
- بدون LMS کامل
- بدون پنل ادمین حجیم
- جستجوی وبلاگ فقط UI آماده‌سازی شده

## استقرار

طبق راهنمای Next.js پروژه: `npm run build` سپس `npm run start` (Node server).
استقرار بدون مجوز صریح انجام نمی‌شود.
