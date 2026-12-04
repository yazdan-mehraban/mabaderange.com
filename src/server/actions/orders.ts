"use server";

import { revalidatePath } from "next/cache";
import { OrderStatus, PaymentStatus } from "@prisma/client";
import { z } from "zod";
import { writeAuditLog } from "@/lib/auth/audit";
import { requireAdminPermission, type ActionState } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";

const updateSchema = z.object({
  id: z.string().min(1),
  status: z.nativeEnum(OrderStatus),
  paymentStatus: z.nativeEnum(PaymentStatus),
  adminNotes: z.string().trim().max(5000).optional(),
});

export async function updateOrderAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("orders:manage");
  const parsed = updateSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
    paymentStatus: formData.get("paymentStatus"),
    adminNotes: String(formData.get("adminNotes") || "") || undefined,
  });
  if (!parsed.success) return { error: "اطلاعات سفارش نامعتبر است." };

  const { id, status, paymentStatus, adminNotes } = parsed.data;
  await prisma.order.update({
    where: { id },
    data: {
      status,
      paymentStatus,
      adminNotes: adminNotes?.trim() || null,
    },
  });

  await writeAuditLog({
    userId: user.id,
    action: "order.update",
    entityType: "Order",
    entityId: id,
    meta: { status, paymentStatus },
  });

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${id}`);
  return { success: "سفارش به‌روزرسانی شد." };
}
