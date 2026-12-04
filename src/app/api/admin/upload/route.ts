import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { writeAuditLog } from "@/lib/auth/audit";
import { can } from "@/lib/auth/permissions";
import { getAdminSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

const ALLOWED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const EXT_BY_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

function maxBytes() {
  const raw = Number(process.env.UPLOAD_MAX_BYTES || 5_242_880);
  return Number.isFinite(raw) && raw > 0 ? raw : 5_242_880;
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (session.user.mustChangePassword) {
    return NextResponse.json({ error: "password_change_required" }, { status: 403 });
  }
  if (!can(session.user.role, "media:manage")) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const alt = String(formData.get("alt") || "").trim();

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "file_required" }, { status: 400 });
  }
  if (!ALLOWED_MIME.has(file.type)) {
    return NextResponse.json(
      { error: "فقط تصاویر jpeg/png/webp/gif مجاز هستند." },
      { status: 400 },
    );
  }
  if (file.size > maxBytes()) {
    return NextResponse.json(
      { error: "حجم فایل بیش از حد مجاز است." },
      { status: 400 },
    );
  }

  const now = new Date();
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const ext = EXT_BY_MIME[file.type] || "bin";
  const filename = `${crypto.randomUUID()}.${ext}`;
  const relativeDir = path.posix.join("uploads", year, month);
  const publicDir = path.join(process.cwd(), "public", "uploads", year, month);
  await mkdir(publicDir, { recursive: true });

  const bytes = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(publicDir, filename), bytes);

  const url = `/${relativeDir}/${filename}`;
  const asset = await prisma.mediaAsset.create({
    data: {
      filename,
      originalName: file.name.slice(0, 200),
      url,
      mimeType: file.type,
      sizeBytes: file.size,
      alt,
    },
  });

  await writeAuditLog({
    userId: session.user.id,
    action: "media.upload",
    entityType: "MediaAsset",
    entityId: asset.id,
  });

  return NextResponse.json({
    id: asset.id,
    url: asset.url,
    alt: asset.alt,
  });
}
