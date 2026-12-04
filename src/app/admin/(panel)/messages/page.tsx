import { connection } from "next/server";
import { MessageStatus } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminPagination } from "@/components/admin/AdminPagination";
import { AdminSearchForm } from "@/components/admin/AdminSearchForm";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { messageStatusLabels } from "@/lib/admin/labels";
import { ADMIN_PAGE_SIZE, pageSkip, parsePage, parseQuery, totalPages } from "@/lib/admin/pagination";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { formatPersianDate } from "@/lib/format";
import {
  deleteMessageAction,
  updateMessageStatusAction,
} from "@/server/actions/messages";

export default async function AdminMessagesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  await requireAdminPermission("messages:manage");
  const sp = await searchParams;
  const q = parseQuery(sp.q);
  const page = parsePage(sp.page);
  const where = q
    ? {
        OR: [
          { name: { contains: q } },
          { email: { contains: q } },
          { subject: { contains: q } },
          { message: { contains: q } },
        ],
      }
    : {};
  const [total, items] = await Promise.all([
    prisma.contactMessage.count({ where }),
    prisma.contactMessage.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: pageSkip(page),
      take: ADMIN_PAGE_SIZE,
    }),
  ]);

  return (
    <div>
      <AdminPageHeader title="پیام‌ها" description="پیام‌های فرم تماس" />
      <AdminSearchForm defaultValue={q} />
      {items.length === 0 ? (
        <p className="mt-8 text-muted">پیامی یافت نشد.</p>
      ) : (
        <div className="mt-6 space-y-4">
          {items.map((item) => (
            <article key={item.id} className="rounded-[1.2rem] border border-border bg-surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-bold">{item.subject}</h2>
                  <p className="mt-1 text-sm text-muted">
                    {item.name} · <span dir="ltr">{item.email}</span> ·{" "}
                    {formatPersianDate(item.createdAt.toISOString())}
                  </p>
                </div>
                <span className="sample-badge">{messageStatusLabels[item.status]}</span>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-charcoal">{item.message}</p>
              <div className="mt-4 flex flex-wrap items-end gap-3">
                <ActionForm action={updateMessageStatusAction} submitLabel="ذخیره وضعیت" className="flex flex-wrap items-end gap-2">
                  <input type="hidden" name="id" value={item.id} />
                  <select name="status" defaultValue={item.status} className="field w-auto">
                    {(Object.keys(MessageStatus) as MessageStatus[]).map((key) => (
                      <option key={key} value={key}>
                        {messageStatusLabels[key]}
                      </option>
                    ))}
                  </select>
                </ActionForm>
                <form action={deleteMessageAction}>
                  <input type="hidden" name="id" value={item.id} />
                  <ConfirmSubmit message="حذف پیام؟" type="submit" className="btn btn-ghost text-terracotta">
                    حذف
                  </ConfirmSubmit>
                </form>
              </div>
            </article>
          ))}
        </div>
      )}
      <AdminPagination page={page} totalPages={totalPages(total)} basePath="/admin/messages" q={q} />
    </div>
  );
}
