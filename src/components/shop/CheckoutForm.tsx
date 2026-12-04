"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/shop/CartProvider";
import { formatPlaceholderPrice, toPersianDigits } from "@/lib/format";

type ShippingState = {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  postalCode: string;
  notes: string;
};

const initial: ShippingState = {
  fullName: "",
  phone: "",
  city: "",
  address: "",
  postalCode: "",
  notes: "",
};

export function CheckoutForm() {
  const { items, ready, itemCount } = useCart();
  const [values, setValues] = useState<ShippingState>(initial);
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (!ready) {
    return <p className="text-muted">در حال بارگذاری...</p>;
  }

  if (items.length === 0) {
    return (
      <div className="space-y-4">
        <p className="text-muted">سبد خرید خالی است؛ ابتدا محصولی اضافه کنید.</p>
        <Button href="/shop" variant="primary">
          رفتن به فروشگاه
        </Button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="organic-panel border border-border bg-surface px-6 py-8">
        <p className="text-lg font-semibold text-turquoise">اطلاعات ارسال ذخیره شد (نمونه رابط)</p>
        <p className="mt-2 leading-8 text-muted">
          درگاه پرداخت هنوز متصل نیست. هیچ مبلغی دریافت نشده و سفارش واقعی ثبت نشده است. این مرحله
          فقط معماری فرم ارسال را نشان می‌دهد.
        </p>
        <Button href="/shop" variant="secondary" className="mt-5">
          بازگشت به فروشگاه
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="rounded-2xl border border-beige/80 bg-beige/20 px-4 py-3 text-sm text-muted">
          پرداخت آنلاین در فاز بعد متصل می‌شود. فعلاً فقط فیلدهای ارسال را تکمیل کنید.
        </div>

        {(
          [
            ["fullName", "نام و نام خانوادگی", "text"],
            ["phone", "شماره تماس", "tel"],
            ["city", "شهر", "text"],
            ["postalCode", "کد پستی", "text"],
          ] as const
        ).map(([key, label, type]) => (
          <div key={key}>
            <label htmlFor={`ship-${key}`} className="mb-1.5 block text-sm font-medium">
              {label}
            </label>
            <input
              id={`ship-${key}`}
              required
              type={type}
              className="field"
              value={values[key]}
              dir={key === "phone" || key === "postalCode" ? "ltr" : undefined}
              onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
            />
          </div>
        ))}

        <div>
          <label htmlFor="ship-address" className="mb-1.5 block text-sm font-medium">
            آدرس کامل
          </label>
          <textarea
            id="ship-address"
            required
            rows={3}
            className="field resize-y"
            value={values.address}
            onChange={(e) => setValues((v) => ({ ...v, address: e.target.value }))}
          />
        </div>

        <div>
          <label htmlFor="ship-notes" className="mb-1.5 block text-sm font-medium">
            توضیحات (اختیاری)
          </label>
          <textarea
            id="ship-notes"
            rows={3}
            className="field resize-y"
            value={values.notes}
            onChange={(e) => setValues((v) => ({ ...v, notes: e.target.value }))}
          />
        </div>

        <Button type="submit" variant="primary">
          ثبت اطلاعات ارسال (بدون پرداخت)
        </Button>
      </form>

      <aside className="h-fit rounded-[1.75rem] border border-border bg-surface p-6">
        <h2 className="text-lg font-bold">خلاصه سبد</h2>
        <p className="mt-1 text-sm text-muted">{toPersianDigits(itemCount)} آیتم</p>
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item.slug} className="flex justify-between gap-3 text-sm">
              <span>
                {item.title} × {toPersianDigits(item.qty)}
              </span>
              <span className="text-muted">{formatPlaceholderPrice(item.priceToman)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-7 text-muted">
          جمع مبلغ پس از اتصال درگاه محاسبه و نمایش داده می‌شود. قیمت‌های فعلی نمونه هستند.
        </p>
      </aside>
    </div>
  );
}
