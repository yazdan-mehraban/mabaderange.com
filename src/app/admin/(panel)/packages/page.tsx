import Link from "next/link";
import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminPagination } from "@/components/admin/AdminPagination";
import { AdminSearchForm } from "@/components/admin/AdminSearchForm";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { publishStatusLabels } from "@/lib/admin/labels";
import { ADMIN_PAGE_SIZE, pageSkip, parsePage, parseQuery, totalPages } from "@/lib/admin/pagination";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { deletePackageAction } from "@/server/actions/settings";

export default async function AdminPackagesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  await requireAdminPermission("packages:manage");
  const sp = await searchParams;
  const q = parseQuery(sp.q);
  const page = parsePage(sp.page);
  const where = q ? { OR: [{ title: { contains: q } }, { slug: { contains: q } }] } : {};
  const [total, items] = await Promise.all([
    prisma.educationPackage.count({ where }),
    prisma.educationPackage.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      skip: pageSkip(page),
      take: ADMIN_PAGE_SIZE,
    }),
  ]);

  return (
    <div>
      <AdminPageHeader title="پکیج‌های آموزشی" actionHref="/admin/packages/new" actionLabel="پکیج جدید" />
      <AdminSearchForm defaultValue={q} />
      {items.length === 0 ? (
        <p className="mt-8 text-muted">پکیجی یافت نشد.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-[1.2rem] border border-border bg-surface">
          <table className="min-w-full text-sm">
            <thead className="border-b border-border text-muted">
              <tr>
                <th className="px-4 py-3 text-start font-medium">عنوان</th>
                <th className="px-4 py-3 text-start font-medium">وضعیت</th>
                <th className="px-4 py-3 text-start font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-border/70">
                  <td className="px-4 py-3">
                    <Link href={`/admin/packages/${item.id}`} className="font-semibold text-link">
                      {item.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{publishStatusLabels[item.status]}</td>
                  <td className="px-4 py-3">
                    <form action={deletePackageAction}>
                      <input type="hidden" name="id" value={item.id} />
                      <ConfirmSubmit message="حذف پکیج؟" type="submit" className="text-sm text-terracotta">
                        حذف
                      </ConfirmSubmit>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <AdminPagination page={page} totalPages={totalPages(total)} basePath="/admin/packages" q={q} />
    </div>
  );
}
