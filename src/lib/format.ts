const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

/** Convert Latin digits in a string to Persian digits. */
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => persianDigits[Number(d)] ?? d);
}

/** Format a number with Persian locale grouping and digits. */
export function formatPersianNumber(value: number): string {
  return toPersianDigits(
    new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(value),
  );
}

/**
 * Placeholder price label — never present as a confirmed store price.
 * Pass null/undefined for "به‌زودی".
 */
export function formatPlaceholderPrice(toman: number | null | undefined): string {
  if (toman == null) {
    return "قیمت نمونه — به‌زودی";
  }
  return `${formatPersianNumber(toman)} تومان (نمونه)`;
}

/** Format an ISO date string with Persian calendar digits. */
export function formatPersianDate(isoDate: string): string {
  const date = new Date(isoDate);
  return toPersianDigits(
    new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date),
  );
}

export function formatReadingTime(minutes: number): string {
  return `${toPersianDigits(minutes)} دقیقه مطالعه`;
}
