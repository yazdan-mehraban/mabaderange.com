import Link from "next/link";
import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminPagination } from "@/components/admin/AdminPagination";
import { AdminSearchForm } from "@/components/admin/AdminSearchForm";
import { orderStatusLabels, paymentStatusLabels } from "@/lib/admin/labels";
import { ADMIN_PAGE_SIZE, pageSkip, parsePage, parseQuery, totalPages } from "@/lib/admin/pagination";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { formatPersianNumber } from "@/lib/format";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  await requireAdminPermission("orders:manage");
  const sp = await searchParams;
  const q = parseQuery(sp.q);
  const page = parsePage(sp.page);
  const where = q
    ? {
        OR: [
          { orderNumber: { contains: q } },
          { guestName: { contains: q } },
          { guestPhone: { contains: q } },
          { guestEmail: { contains: q } },
        ],
      }
    : {};
  const [total, items] = await Promise.all([
    prisma.order.count({ where }),
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: pageSkip(page),
      take: ADMIN_PAGE_SIZE,
      include: { customer: true },
    }),
  ]);

  return (
    <div>
      <AdminPageHeader title="سفارش‌ها" description="پیگیری و به‌روزرسانی وضعیت سفارش" />
      <AdminSearchForm defaultValue={q} placeholder="شماره سفارش، نام یا تلفن" />
      {items.length === 0 ? (
        <p className="mt-8 text-muted">سفارشی یافت نشد.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-[1.2rem] border border-border bg-surface">
          <table className="min-w-full text-sm">
            <thead className="border-b border-border text-muted">
              <tr>
                <th className="px-4 py-3 text-start font-medium">شماره</th>
                <th className="px-4 py-3 text-start font-medium">مشتری</th>
                <th className="px-4 py-3 text-start font-medium">مبلغ</th>
                <th className="px-4 py-3 text-start font-medium">وضعیت</th>
                <th className="px-4 py-3 text-start font-medium">پرداخت</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-border/70">
                  <td className="px-4 py-3">
                    <Link href={`/admin/orders/${item.id}`} className="font-semibold text-link">
                      {item.orderNumber}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    {item.customer?.fullName || item.guestName || "—"}
                  </td>
                  <td className="px-4 py-3">{formatPersianNumber(item.totalToman)} تومان</td>
                  <td className="px-4 py-3">{orderStatusLabels[item.status]}</td>
                  <td className="px-4 py-3">{paymentStatusLabels[item.paymentStatus]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <AdminPagination page={page} totalPages={totalPages(total)} basePath="/admin/orders" q={q} />
    </div>
  );
}
