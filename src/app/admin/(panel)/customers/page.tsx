import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminPagination } from "@/components/admin/AdminPagination";
import { AdminSearchForm } from "@/components/admin/AdminSearchForm";
import { ADMIN_PAGE_SIZE, pageSkip, parsePage, parseQuery, totalPages } from "@/lib/admin/pagination";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { toPersianDigits } from "@/lib/format";

export default async function AdminCustomersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  await requireAdminPermission("customers:manage");
  const sp = await searchParams;
  const q = parseQuery(sp.q);
  const page = parsePage(sp.page);
  const where = q
    ? {
        OR: [
          { fullName: { contains: q } },
          { email: { contains: q } },
          { phone: { contains: q } },
        ],
      }
    : {};
  const [total, items] = await Promise.all([
    prisma.customer.count({ where }),
    prisma.customer.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: pageSkip(page),
      take: ADMIN_PAGE_SIZE,
      include: { _count: { select: { orders: true } } },
    }),
  ]);

  return (
    <div>
      <AdminPageHeader title="مشتریان" description="فهرست مشتریان ثبت‌شده در پایگاه‌داده" />
      <AdminSearchForm defaultValue={q} placeholder="نام، ایمیل یا تلفن" />
      {items.length === 0 ? (
        <p className="mt-8 text-muted">مشتری‌ای یافت نشد.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-[1.2rem] border border-border bg-surface">
          <table className="min-w-full text-sm">
            <thead className="border-b border-border text-muted">
              <tr>
                <th className="px-4 py-3 text-start font-medium">نام</th>
                <th className="px-4 py-3 text-start font-medium">تماس</th>
                <th className="px-4 py-3 text-start font-medium">شهر</th>
                <th className="px-4 py-3 text-start font-medium">سفارش‌ها</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-border/70">
                  <td className="px-4 py-3 font-semibold">{item.fullName}</td>
                  <td className="px-4 py-3">
                    <div>{item.phone || "—"}</div>
                    <div className="text-xs text-muted" dir="ltr">
                      {item.email || ""}
                    </div>
                  </td>
                  <td className="px-4 py-3">{item.city || "—"}</td>
                  <td className="px-4 py-3">{toPersianDigits(item._count.orders)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <AdminPagination page={page} totalPages={totalPages(total)} basePath="/admin/customers" q={q} />
    </div>
  );
}
