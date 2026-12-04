"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { BrandWordmark } from "@/components/brand/BrandWordmark";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { useCart } from "@/components/shop/CartProvider";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/site";
import { toPersianDigits } from "@/lib/format";

export function Header() {
  const pathname = usePathname();
  const { itemCount, ready } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-off-white/90 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-4 sm:h-[4.25rem]">
          <BrandWordmark onClick={() => setMenuOpen(false)} size="md" />

          <nav className="hidden items-center gap-1 xl:flex" aria-label="منوی اصلی">
            {siteConfig.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-turquoise/10 font-semibold text-turquoise"
                      : "text-charcoal/80 hover:bg-beige/35 hover:text-charcoal"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-charcoal transition hover:border-turquoise hover:text-turquoise"
              onClick={() => setCartOpen(true)}
              aria-label="باز کردن سبد خرید"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              {ready && itemCount > 0 ? (
                <span className="absolute -top-1 -start-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-turquoise px-1 text-[0.7rem] font-bold text-white">
                  {toPersianDigits(itemCount)}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-charcoal transition hover:border-turquoise hover:text-turquoise xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              )}
            </button>
          </div>
        </Container>

        {menuOpen ? (
          <nav
            id="mobile-nav"
            className="border-t border-border bg-off-white xl:hidden"
            aria-label="منوی موبایل"
          >
            <Container className="flex flex-col gap-1 py-3">
              <div className="px-1 pb-2 pt-1">
                <BrandWordmark size="sm" onClick={() => setMenuOpen(false)} />
              </div>
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-3 text-base hover:bg-beige/30"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </Container>
          </nav>
        ) : null}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
