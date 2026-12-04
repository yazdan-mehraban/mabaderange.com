import Link from "next/link";
import { toPersianDigits } from "@/lib/format";

export function AdminPagination({
  page,
  totalPages,
  basePath,
  q,
}: {
  page: number;
  totalPages: number;
  basePath: string;
  q?: string;
}) {
  if (totalPages <= 1) return null;

  function href(target: number) {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (target > 1) params.set("page", String(target));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  return (
    <div className="mt-6 flex items-center justify-center gap-3 text-sm">
      {page > 1 ? (
        <Link href={href(page - 1)} className="text-link">
          قبلی
        </Link>
      ) : (
        <span className="text-muted">قبلی</span>
      )}
      <span>
        صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
      </span>
      {page < totalPages ? (
        <Link href={href(page + 1)} className="text-link">
          بعدی
        </Link>
      ) : (
        <span className="text-muted">بعدی</span>
      )}
    </div>
  );
}
