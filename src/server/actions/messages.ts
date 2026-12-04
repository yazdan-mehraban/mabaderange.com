"use server";

import { revalidatePath } from "next/cache";
import { MessageStatus } from "@prisma/client";
import { writeAuditLog } from "@/lib/auth/audit";
import { requireAdminPermission, type ActionState } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";

export async function updateMessageStatusAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("messages:manage");
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "") as MessageStatus;
  if (!id || !Object.values(MessageStatus).includes(status)) {
    return { error: "وضعیت نامعتبر است." };
  }

  await prisma.contactMessage.update({
    where: { id },
    data: { status },
  });

  await writeAuditLog({
    userId: user.id,
    action: "message.update",
    entityType: "ContactMessage",
    entityId: id,
    meta: { status },
  });

  revalidatePath("/admin/messages");
  return { success: "وضعیت پیام به‌روز شد." };
}

export async function markMessageReadAction(formData: FormData): Promise<void> {
  const user = await requireAdminPermission("messages:manage");
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.contactMessage.update({
    where: { id },
    data: { status: "read" },
  });
  await writeAuditLog({
    userId: user.id,
    action: "message.read",
    entityType: "ContactMessage",
    entityId: id,
  });
  revalidatePath("/admin/messages");
}

export async function deleteMessageAction(formData: FormData): Promise<void> {
  const user = await requireAdminPermission("messages:manage");
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.contactMessage.delete({ where: { id } });
  await writeAuditLog({
    userId: user.id,
    action: "message.delete",
    entityType: "ContactMessage",
    entityId: id,
  });
  revalidatePath("/admin/messages");
}
