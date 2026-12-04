"use client";

import { Search } from "lucide-react";

/** Search UI shell — wired for future filtering, not a live search yet. */
export function BlogSearch() {
  return (
    <form
      role="search"
      className="relative"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <label htmlFor="blog-search" className="sr-only">
        جستجوی مقالات
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted"
        strokeWidth={1.75}
        aria-hidden
      />
      <input
        id="blog-search"
        type="search"
        name="q"
        placeholder="جستجوی مقالات (به‌زودی)"
        className="field pe-4 ps-10"
        disabled
        aria-disabled="true"
      />
      <p className="mt-2 text-xs text-muted">جستجوی کامل در فاز بعد فعال می‌شود.</p>
    </form>
  );
}
