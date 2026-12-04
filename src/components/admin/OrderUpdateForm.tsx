"use client";

import type { Order, OrderStatus, PaymentStatus } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { orderStatusLabels, paymentStatusLabels } from "@/lib/admin/labels";
import { updateOrderAction } from "@/server/actions/orders";

const orderStatuses = Object.keys(orderStatusLabels) as OrderStatus[];
const paymentStatuses = Object.keys(paymentStatusLabels) as PaymentStatus[];

export function OrderUpdateForm({ order }: { order: Order }) {
  return (
    <ActionForm action={updateOrderAction} className="mt-4 space-y-3" submitLabel="به‌روزرسانی سفارش">
      <input type="hidden" name="id" value={order.id} />
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor={`status-${order.id}`}>
            وضعیت سفارش
          </label>
          <select id={`status-${order.id}`} name="status" defaultValue={order.status} className="field">
            {orderStatuses.map((s) => (
              <option key={s} value={s}>
                {orderStatusLabels[s]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor={`payment-${order.id}`}>
            وضعیت پرداخت
          </label>
          <select
            id={`payment-${order.id}`}
            name="paymentStatus"
            defaultValue={order.paymentStatus}
            className="field"
          >
            {paymentStatuses.map((s) => (
              <option key={s} value={s}>
                {paymentStatusLabels[s]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-semibold" htmlFor={`notes-${order.id}`}>
          یادداشت مدیر
        </label>
        <textarea
          id={`notes-${order.id}`}
          name="adminNotes"
          rows={3}
          defaultValue={order.adminNotes || ""}
          className="field resize-y"
        />
      </div>
    </ActionForm>
  );
}