"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { PublishStatus } from "@prisma/client";
import { z } from "zod";
import { writeAuditLog } from "@/lib/auth/audit";
import { requireAdminPermission, type ActionState } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/slug";

const workshopSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: z.string().trim().max(120).optional(),
  summary: z.string().trim().max(2000).optional(),
  description: z.string().trim().max(20000).optional(),
  imageUrl: z.string().trim().max(500).optional(),
  location: z.string().trim().max(300).optional(),
  scheduleNote: z.string().trim().max(2000).optional(),
  capacity: z.coerce.number().int().positive().nullable().optional(),
  priceToman: z.coerce.number().int().nonnegative().nullable().optional(),
  registrationOpen: z.coerce.boolean().default(true),
  status: z.nativeEnum(PublishStatus),
});

function emptyToNull(value?: string | null) {
  const v = value?.trim();
  return v ? v : null;
}

function parseOptionalInt(formData: FormData, key: string) {
  const raw = String(formData.get(key) ?? "").trim();
  if (!raw) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? Math.trunc(n) : null;
}

function formToWorkshop(formData: FormData) {
  return workshopSchema.safeParse({
    title: formData.get("title"),
    slug: String(formData.get("slug") || "").trim() || undefined,
    summary: String(formData.get("summary") || "") || undefined,
    description: String(formData.get("description") || "") || undefined,
    imageUrl: String(formData.get("imageUrl") || "") || undefined,
    location: String(formData.get("location") || "") || undefined,
    scheduleNote: String(formData.get("scheduleNote") || "") || undefined,
    capacity: parseOptionalInt(formData, "capacity"),
    priceToman: parseOptionalInt(formData, "priceToman"),
    registrationOpen: formData.get("registrationOpen") === "on",
    status: formData.get("status") || "draft",
  });
}

export async function createWorkshopAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("workshops:manage");
  const parsed = formToWorkshop(formData);
  if (!parsed.success) return { error: "اطلاعات کارگاه نامعتبر است." };

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  if (await prisma.workshop.findUnique({ where: { slug } })) {
    return { error: "این نامک قبلاً استفاده شده است." };
  }

  const workshop = await prisma.workshop.create({
    data: {
      title: data.title,
      slug,
      summary: emptyToNull(data.summary),
      description: emptyToNull(data.description),
      imageUrl: emptyToNull(data.imageUrl),
      location: emptyToNull(data.location),
      scheduleNote: emptyToNull(data.scheduleNote),
      capacity: data.capacity,
      priceToman: data.priceToman,
      registrationOpen: data.registrationOpen,
      status: data.status,
    },
  });

  await writeAuditLog({
    userId: user.id,
    action: "workshop.create",
    entityType: "Workshop",
    entityId: workshop.id,
  });

  revalidatePath("/admin/workshops");
  revalidatePath("/workshops");
  redirect(`/admin/workshops/${workshop.id}`);
}

export async function updateWorkshopAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireAdminPermission("workshops:manage");
  const id = String(formData.get("id") || "");
  if (!id) return { error: "شناسه کارگاه نامعتبر است." };

  const parsed = formToWorkshop(formData);
  if (!parsed.success) return { error: "اطلاعات کارگاه نامعتبر است." };

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  const conflict = await prisma.workshop.findFirst({
    where: { slug, NOT: { id } },
  });
  if (conflict) return { error: "این نامک قبلاً استفاده شده است." };

  await prisma.workshop.update({
    where: { id },
    data: {
      title: data.title,
      slug,
      summary: emptyToNull(data.summary),
      description: emptyToNull(data.description),
      imageUrl: emptyToNull(data.imageUrl),
      location: emptyToNull(data.location),
      scheduleNote: emptyToNull(data.scheduleNote),
      capacity: data.capacity,
      priceToman: data.priceToman,
      registrationOpen: data.registrationOpen,
      status: data.status,
    },
  });

  await writeAuditLog({
    userId: user.id,
    action: "workshop.update",
    entityType: "Workshop",
    entityId: id,
  });

  revalidatePath("/admin/workshops");
  revalidatePath(`/admin/workshops/${id}`);
  revalidatePath("/workshops");
  return { success: "کارگاه ذخیره شد." };
}

export async function deleteWorkshopAction(formData: FormData): Promise<void> {
  const user = await requireAdminPermission("workshops:manage");
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.workshop.delete({ where: { id } });
  await writeAuditLog({
    userId: user.id,
    action: "workshop.delete",
    entityType: "Workshop",
    entityId: id,
  });
  revalidatePath("/admin/workshops");
  revalidatePath("/workshops");
  redirect("/admin/workshops");
}
