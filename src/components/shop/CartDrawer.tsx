"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/shop/CartProvider";
import { formatPlaceholderPrice, toPersianDigits } from "@/lib/format";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, setQty, removeItem, itemCount } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="سبد خرید">
      <button
        type="button"
        className="absolute inset-0 bg-charcoal/40"
        aria-label="بستن سبد خرید"
        onClick={onClose}
      />
      <aside className="absolute inset-y-0 start-0 flex w-full max-w-md flex-col bg-off-white shadow-soft">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-lg font-bold">سبد خرید ({toPersianDigits(itemCount)})</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-3 py-1 text-sm text-muted hover:bg-beige/40"
          >
            بستن
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="text-muted">سبد خرید خالی است.</p>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-3">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-beige/40">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <p className="truncate font-semibold">{item.title}</p>
                    <p className="text-sm text-muted">
                      {formatPlaceholderPrice(item.priceToman)}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <label className="sr-only" htmlFor={`qty-${item.slug}`}>
                        تعداد {item.title}
                      </label>
                      <input
                        id={`qty-${item.slug}`}
                        type="number"
                        min={1}
                        value={item.qty}
                        onChange={(e) =>
                          setQty(item.slug, Math.max(1, Number(e.target.value) || 1))
                        }
                        className="field w-16 py-1 text-center"
                      />
                      <button
                        type="button"
                        className="text-sm text-terracotta underline-offset-2 hover:underline"
                        onClick={() => removeItem(item.slug)}
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-3 border-t border-border px-5 py-4">
          <p className="text-sm text-muted">
            درگاه پرداخت هنوز متصل نیست. می‌توانید سبد را بررسی و فرم ارسال را پر کنید.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button href="/cart" variant="secondary" className="flex-1" onClick={onClose}>
              مشاهده سبد
            </Button>
            <Button href="/checkout" variant="primary" className="flex-1" onClick={onClose}>
              ادامه خرید
            </Button>
          </div>
          <Link href="/shop" onClick={onClose} className="text-link block text-center text-sm">
            بازگشت به فروشگاه
          </Link>
        </div>
      </aside>
    </div>
  );
}
