import { connection } from "next/server";
import { CategoryType } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { categoryTypeLabels } from "@/lib/admin/labels";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import {
  createCategoryAction,
  createTagAction,
  deleteCategoryAction,
  deleteTagAction,
} from "@/server/actions/categories";

export default async function AdminCategoriesPage() {
  await connection();
  await requireAdminPermission("categories:manage");
  const [categories, tags] = await Promise.all([
    prisma.category.findMany({ orderBy: [{ type: "asc" }, { name: "asc" }] }),
    prisma.tag.findMany({ orderBy: [{ type: "asc" }, { name: "asc" }] }),
  ]);

  return (
    <div className="space-y-10">
      <AdminPageHeader title="دسته‌ها و برچسب‌ها" />
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.2rem] border border-border bg-surface p-5">
          <h2 className="mb-4 text-lg font-bold">دسته جدید</h2>
          <ActionForm action={createCategoryAction} submitLabel="ایجاد دسته">
            <select name="type" className="field" defaultValue="product">
              {(Object.keys(CategoryType) as CategoryType[]).map((key) => (
                <option key={key} value={key}>
                  {categoryTypeLabels[key]}
                </option>
              ))}
            </select>
            <input name="name" required placeholder="نام" className="field" />
            <input name="slug" placeholder="نامک (اختیاری)" className="field" dir="ltr" />
            <textarea name="description" rows={2} placeholder="توضیح" className="field resize-y" />
          </ActionForm>
        </div>
        <div className="rounded-[1.2rem] border border-border bg-surface p-5">
          <h2 className="mb-4 text-lg font-bold">برچسب جدید</h2>
          <ActionForm action={createTagAction} submitLabel="ایجاد برچسب">
            <select name="type" className="field" defaultValue="article">
              {(Object.keys(CategoryType) as CategoryType[]).map((key) => (
                <option key={key} value={key}>
                  {categoryTypeLabels[key]}
                </option>
              ))}
            </select>
            <input name="name" required placeholder="نام" className="field" />
            <input name="slug" placeholder="نامک (اختیاری)" className="field" dir="ltr" />
          </ActionForm>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold">دسته‌ها</h2>
        {categories.length === 0 ? (
          <p className="text-muted">دسته‌ای ثبت نشده است.</p>
        ) : (
          <ul className="space-y-2">
            {categories.map((item) => (
              <li key={item.id} className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-sm">
                <span>
                  <strong>{item.name}</strong>
                  <span className="ms-2 text-muted">
                    {categoryTypeLabels[item.type]} · {item.slug}
                  </span>
                </span>
                <form action={deleteCategoryAction}>
                  <input type="hidden" name="id" value={item.id} />
                  <ConfirmSubmit message="حذف دسته؟" type="submit" className="text-terracotta">
                    حذف
                  </ConfirmSubmit>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold">برچسب‌ها</h2>
        {tags.length === 0 ? (
          <p className="text-muted">برچسبی ثبت نشده است.</p>
        ) : (
          <ul className="space-y-2">
            {tags.map((item) => (
              <li key={item.id} className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-sm">
                <span>
                  <strong>{item.name}</strong>
                  <span className="ms-2 text-muted">
                    {categoryTypeLabels[item.type]} · {item.slug}
                  </span>
                </span>
                <form action={deleteTagAction}>
                  <input type="hidden" name="id" value={item.id} />
                  <ConfirmSubmit message="حذف برچسب؟" type="submit" className="text-terracotta">
                    حذف
                  </ConfirmSubmit>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
