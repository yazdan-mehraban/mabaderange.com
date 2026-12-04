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
import { toPersianDigits } from "@/lib/format";
import { deleteProductAction } from "@/server/actions/products";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  await requireAdminPermission("products:manage");
  const sp = await searchParams;
  const q = parseQuery(sp.q);
  const page = parsePage(sp.page);
  const where = q
    ? { OR: [{ title: { contains: q } }, { slug: { contains: q } }, { sku: { contains: q } }] }
    : {};
  const [total, items] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      skip: pageSkip(page),
      take: ADMIN_PAGE_SIZE,
      include: { category: true },
    }),
  ]);

  return (
    <div>
      <AdminPageHeader
        title="محصولات"
        description="مدیریت آثار فروشگاه"
        actionHref="/admin/products/new"
        actionLabel="محصول جدید"
      />
      <AdminSearchForm defaultValue={q} placeholder="جستجوی عنوان، نامک یا SKU" />
      {items.length === 0 ? (
        <p className="mt-8 text-muted">محصولی یافت نشد.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-[1.2rem] border border-border bg-surface">
          <table className="min-w-full text-sm">
            <thead className="border-b border-border text-muted">
              <tr>
                <th className="px-4 py-3 text-start font-medium">عنوان</th>
                <th className="px-4 py-3 text-start font-medium">وضعیت</th>
                <th className="px-4 py-3 text-start font-medium">موجودی</th>
                <th className="px-4 py-3 text-start font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-border/70">
                  <td className="px-4 py-3">
                    <Link href={`/admin/products/${item.id}`} className="font-semibold text-link">
                      {item.title}
                    </Link>
                    <p className="text-xs text-muted">{item.category?.name || "بدون دسته"}</p>
                  </td>
                  <td className="px-4 py-3">{publishStatusLabels[item.status]}</td>
                  <td className="px-4 py-3">{toPersianDigits(item.stockQty)}</td>
                  <td className="px-4 py-3">
                    <form action={deleteProductAction}>
                      <input type="hidden" name="id" value={item.id} />
                      <ConfirmSubmit message="این محصول حذف شود؟" type="submit" className="text-sm text-terracotta">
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
      <AdminPagination page={page} totalPages={totalPages(total)} basePath="/admin/products" q={q} />
    </div>
  );
}
