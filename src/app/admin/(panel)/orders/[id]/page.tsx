import { notFound } from "next/navigation";
import { connection } from "next/server";
import { OrderStatus, PaymentStatus } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { orderStatusLabels, paymentStatusLabels } from "@/lib/admin/labels";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { formatPersianNumber } from "@/lib/format";
import { updateOrderAction } from "@/server/actions/orders";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  await requireAdminPermission("orders:manage");
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true, customer: true },
  });
  if (!order) notFound();

  return (
    <div className="space-y-6">
      <AdminPageHeader title={`سفارش ${order.orderNumber}`} />
      <div className="rounded-[1.2rem] border border-border bg-surface p-5 text-sm">
        <p>مشتری: {order.customer?.fullName || order.guestName || "—"}</p>
        <p className="mt-1">تلفن: {order.customer?.phone || order.guestPhone || "—"}</p>
        <p className="mt-1">ایمیل: {order.customer?.email || order.guestEmail || "—"}</p>
        <p className="mt-1">جمع: {formatPersianNumber(order.totalToman)} تومان</p>
        <ul className="mt-4 space-y-2 border-t border-border pt-4">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between gap-3">
              <span>
                {item.title} × {item.quantity}
              </span>
              <span>{formatPersianNumber(item.lineTotal)}</span>
            </li>
          ))}
        </ul>
      </div>
      <ActionForm action={updateOrderAction} submitLabel="به‌روزرسانی سفارش">
        <input type="hidden" name="id" value={order.id} />
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="status">
              وضعیت سفارش
            </label>
            <select id="status" name="status" defaultValue={order.status} className="field">
              {(Object.keys(OrderStatus) as OrderStatus[]).map((key) => (
                <option key={key} value={key}>
                  {orderStatusLabels[key]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="paymentStatus">
              وضعیت پرداخت
            </label>
            <select
              id="paymentStatus"
              name="paymentStatus"
              defaultValue={order.paymentStatus}
              className="field"
            >
              {(Object.keys(PaymentStatus) as PaymentStatus[]).map((key) => (
                <option key={key} value={key}>
                  {paymentStatusLabels[key]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="adminNotes">
            یادداشت ادمین
          </label>
          <textarea
            id="adminNotes"
            name="adminNotes"
            rows={4}
            defaultValue={order.adminNotes || ""}
            className="field resize-y"
          />
        </div>
      </ActionForm>
    </div>
  );
}
