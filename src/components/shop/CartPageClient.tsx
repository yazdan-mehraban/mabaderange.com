"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/shop/CartProvider";
import { formatPlaceholderPrice, toPersianDigits } from "@/lib/format";

export function CartPageClient() {
  const { items, ready, setQty, removeItem, clear, itemCount } = useCart();

  if (!ready) {
    return <p className="text-muted">در حال بارگذاری سبد...</p>;
  }

  if (items.length === 0) {
    return (
      <div className="space-y-4">
        <p className="text-muted">سبد خرید خالی است.</p>
        <Button href="/shop" variant="primary">
          مشاهده فروشگاه
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <p className="text-muted">{toPersianDigits(itemCount)} آیتم در سبد</p>
      <ul className="divide-y divide-border border-y border-border">
        {items.map((item) => (
          <li key={item.slug} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center">
            <div className="relative h-28 w-28 overflow-hidden rounded-2xl bg-beige/40">
              <Image src={item.image} alt={item.title} fill className="object-cover" sizes="112px" />
            </div>
            <div className="flex-1 space-y-1">
              <Link href={`/shop/${item.slug}`} className="text-lg font-semibold hover:text-turquoise">
                {item.title}
              </Link>
              <p className="text-sm text-muted">{formatPlaceholderPrice(item.priceToman)}</p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                value={item.qty}
                aria-label={`تعداد ${item.title}`}
                onChange={(e) => setQty(item.slug, Math.max(1, Number(e.target.value) || 1))}
                className="field w-20 py-2 text-center"
              />
              <button
                type="button"
                className="text-sm text-terracotta"
                onClick={() => removeItem(item.slug)}
              >
                حذف
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" className="text-sm text-muted underline" onClick={clear}>
          خالی کردن سبد
        </button>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button href="/shop" variant="ghost">
            ادامه خرید
          </Button>
          <Button href="/checkout" variant="primary">
            ادامه به تسویه
          </Button>
        </div>
      </div>
    </div>
  );
}
