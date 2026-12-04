"use server";

import { revalidatePath } from "next/cache";
import { writeAuditLog } from "@/lib/auth/audit";
import { requireAdminPermission, type ActionState } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";

export async function updateMediaAltAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("media:manage");
  const id = String(formData.get("id") || "");
  const alt = String(formData.get("alt") || "").trim();
  if (!id) return { error: "شناسه رسانه نامعتبر است." };

  await prisma.mediaAsset.update({
    where: { id },
    data: { alt },
  });

  await writeAuditLog({
    userId: user.id,
    action: "media.update",
    entityType: "MediaAsset",
    entityId: id,
  });

  revalidatePath("/admin/media");
  return { success: "متن جایگزین ذخیره شد." };
}

export async function deleteMediaAction(formData: FormData): Promise<void> {
  const user = await requireAdminPermission("media:manage");
  const id = String(formData.get("id") || "");
  if (!id) return;

  await prisma.mediaAsset.delete({ where: { id } });
  await writeAuditLog({
    userId: user.id,
    action: "media.delete",
    entityType: "MediaAsset",
    entityId: id,
  });
  revalidatePath("/admin/media");
}
