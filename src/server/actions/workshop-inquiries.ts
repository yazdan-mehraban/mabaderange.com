"use server";

import { revalidatePath } from "next/cache";
import { MessageStatus } from "@prisma/client";
import { z } from "zod";
import { writeAuditLog } from "@/lib/auth/audit";
import { requireAdminPermission, type ActionState } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(8).max(40),
  workshopType: z.string().trim().max(120).optional(),
  preferredTime: z.string().trim().min(2).max(200),
  notes: z.string().trim().max(5000).optional(),
});

export type WorkshopInquiryState = {
  error?: string;
  success?: boolean;
  fieldErrors?: Partial<
    Record<"name" | "phone" | "workshopType" | "preferredTime" | "notes", string>
  >;
};

export async function submitWorkshopInquiry(
  _prev: WorkshopInquiryState,
  formData: FormData,
): Promise<WorkshopInquiryState> {
  const parsed = inquirySchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    workshopType: String(formData.get("workshopType") || "") || undefined,
    preferredTime: formData.get("preferredTime"),
    notes: String(formData.get("notes") || "") || undefined,
  });

  if (!parsed.success) {
    const fieldErrors: WorkshopInquiryState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (
        key === "name" ||
        key === "phone" ||
        key === "workshopType" ||
        key === "preferredTime" ||
        key === "notes"
      ) {
        fieldErrors[key] = "مقدار نامعتبر است.";
      }
    }
    return { error: "لطفاً فرم را کامل و صحیح پر کنید.", fieldErrors };
  }

  await prisma.workshopInquiry.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      workshopType: parsed.data.workshopType || null,
      preferredTime: parsed.data.preferredTime,
      notes: parsed.data.notes || null,
    },
  });

  return { success: true };
}

export async function updateWorkshopInquiryStatusAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("messages:manage");
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "") as MessageStatus;
  if (!id || !Object.values(MessageStatus).includes(status)) {
    return { error: "وضعیت نامعتبر است." };
  }

  await prisma.workshopInquiry.update({
    where: { id },
    data: { status },
  });

  await writeAuditLog({
    userId: user.id,
    action: "workshopInquiry.update",
    entityType: "WorkshopInquiry",
    entityId: id,
    meta: { status },
  });

  revalidatePath("/admin/messages");
  return { success: "وضعیت درخواست به‌روز شد." };
}

export async function markWorkshopInquiryReadAction(formData: FormData): Promise<void> {
  const user = await requireAdminPermission("messages:manage");
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.workshopInquiry.update({
    where: { id },
    data: { status: "read" },
  });
  await writeAuditLog({
    userId: user.id,
    action: "workshopInquiry.read",
    entityType: "WorkshopInquiry",
    entityId: id,
  });
  revalidatePath("/admin/messages");
}
