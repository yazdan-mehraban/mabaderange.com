import Link from "next/link";
import { siteConfig } from "@/lib/site";

type BrandWordmarkProps = {
  href?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  asLink?: boolean;
  onClick?: () => void;
};

const sizeClass = {
  sm: "text-base sm:text-lg",
  md: "text-lg sm:text-xl",
  lg: "text-2xl sm:text-3xl",
} as const;

/**
 * Temporary typographic wordmark — not an approved official logo asset.
 * Displays the official Persian brand name exactly: معبد رنگ
 */
export function BrandWordmark({
  href = "/",
  className = "",
  size = "md",
  asLink = true,
  onClick,
}: BrandWordmarkProps) {
  const classes = [
    "inline-flex items-baseline gap-1 font-bold tracking-tight text-charcoal",
    sizeClass[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const mark = (
    <span className={classes} aria-label={siteConfig.nameFa}>
      <span className="text-turquoise">معبد</span>
      <span className="mx-1 text-beige">·</span>
      <span>رنگ</span>
    </span>
  );

  if (!asLink) return mark;

  return (
    <Link href={href} className="inline-flex no-underline" onClick={onClick}>
      {mark}
    </Link>
  );
}
