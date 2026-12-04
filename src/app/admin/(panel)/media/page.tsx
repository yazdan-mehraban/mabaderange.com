import Image from "next/image";
import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminPagination } from "@/components/admin/AdminPagination";
import { AdminSearchForm } from "@/components/admin/AdminSearchForm";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { MediaUploadForm } from "@/components/admin/MediaUploadForm";
import { ADMIN_PAGE_SIZE, pageSkip, parsePage, parseQuery, totalPages } from "@/lib/admin/pagination";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { deleteMediaAction } from "@/server/actions/media";

export default async function AdminMediaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  await requireAdminPermission("media:manage");
  const sp = await searchParams;
  const q = parseQuery(sp.q);
  const page = parsePage(sp.page);
  const where = q
    ? { OR: [{ originalName: { contains: q } }, { alt: { contains: q } }, { url: { contains: q } }] }
    : {};
  const [total, items] = await Promise.all([
    prisma.mediaAsset.count({ where }),
    prisma.mediaAsset.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: pageSkip(page),
      take: ADMIN_PAGE_SIZE,
    }),
  ]);

  return (
    <div className="space-y-6">
      <AdminPageHeader title="رسانه" description="آپلود و مدیریت تصاویر" />
      <MediaUploadForm />
      <AdminSearchForm defaultValue={q} placeholder="نام فایل یا alt" />
      {items.length === 0 ? (
        <p className="text-muted">رسانه‌ای ثبت نشده است.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.id} className="rounded-[1.2rem] border border-border bg-surface p-3">
              <div className="relative mb-3 aspect-video overflow-hidden rounded-xl bg-beige/30">
                <Image src={item.url} alt={item.alt || item.originalName} fill className="object-cover" sizes="33vw" />
              </div>
              <p className="truncate text-sm font-semibold">{item.originalName}</p>
              <p className="mt-1 truncate text-xs text-muted" dir="ltr">
                {item.url}
              </p>
              <form action={deleteMediaAction} className="mt-3">
                <input type="hidden" name="id" value={item.id} />
                <ConfirmSubmit message="حذف این فایل از پایگاه‌داده؟" type="submit" className="text-sm text-terracotta">
                  حذف
                </ConfirmSubmit>
              </form>
            </article>
          ))}
        </div>
      )}
      <AdminPagination page={page} totalPages={totalPages(total)} basePath="/admin/media" q={q} />
    </div>
  );
}
