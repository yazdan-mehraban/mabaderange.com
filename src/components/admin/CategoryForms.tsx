"use client";

import type { Category, CategoryType, Tag } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { categoryTypeLabels } from "@/lib/admin/labels";
import {
  createCategoryAction,
  createTagAction,
  deleteCategoryAction,
  deleteTagAction,
  updateCategoryAction,
} from "@/server/actions/categories";

const categoryTypes = Object.keys(categoryTypeLabels) as CategoryType[];

export function CreateCategoryForm() {
  return (
    <ActionForm
      action={createCategoryAction}
      className="flex flex-wrap items-end gap-3 rounded-[1.2rem] border border-border bg-surface p-4"
      submitLabel="افزودن دسته"
    >
      <CategoryTypeField />
      <Field label="نام" name="name" required className="min-w-[10rem] flex-1" />
      <Field label="نامک" name="slug" dir="ltr" className="min-w-[8rem] flex-1" />
      <Field label="توضیح" name="description" className="min-w-[12rem] flex-[2]" />
    </ActionForm>
  );
}

export function CategoryRow({ category }: { category: Category }) {
  return (
    <tr className="border-b border-border/70 align-top">
      <td className="px-4 py-3" colSpan={4}>
        <ActionForm
          action={updateCategoryAction}
          className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
          submitLabel="ذخیره"
        >
          <input type="hidden" name="id" value={category.id} />
          <div>
            <span className="mb-1 block text-xs font-semibold text-muted">نوع</span>
            <select name="type" defaultValue={category.type} className="field text-sm">
              {categoryTypes.map((t) => (
                <option key={t} value={t}>
                  {categoryTypeLabels[t]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <span className="mb-1 block text-xs font-semibold text-muted">نام</span>
            <input name="name" defaultValue={category.name} required className="field text-sm" />
          </div>
          <div>
            <span className="mb-1 block text-xs font-semibold text-muted">نامک</span>
            <input name="slug" defaultValue={category.slug} dir="ltr" className="field text-sm" />
          </div>
          <div className="lg:col-span-2">
            <span className="mb-1 block text-xs font-semibold text-muted">توضیح</span>
            <input name="description" defaultValue={category.description || ""} className="field text-sm" />
          </div>
        </ActionForm>
        <form action={deleteCategoryAction} className="mt-2">
          <input type="hidden" name="id" value={category.id} />
          <button type="submit" className="text-sm text-terracotta">
            حذف
          </button>
        </form>
      </td>
    </tr>
  );
}

export function CreateTagForm() {
  return (
    <ActionForm
      action={createTagAction}
      className="flex flex-wrap items-end gap-3 rounded-[1.2rem] border border-border bg-surface p-4"
      submitLabel="افزودن برچسب"
    >
      <CategoryTypeField />
      <Field label="نام" name="name" required className="min-w-[10rem] flex-1" />
      <Field label="نامک" name="slug" dir="ltr" className="min-w-[8rem] flex-1" />
    </ActionForm>
  );
}

export function TagRow({ tag }: { tag: Tag }) {
  return (
    <tr className="border-b border-border/70">
      <td className="px-4 py-3 font-semibold">{tag.name}</td>
      <td className="px-4 py-3 text-muted" dir="ltr">
        {tag.slug}
      </td>
      <td className="px-4 py-3">{categoryTypeLabels[tag.type]}</td>
      <td className="px-4 py-3">
        <form action={deleteTagAction}>
          <input type="hidden" name="id" value={tag.id} />
          <button type="submit" className="text-link text-terracotta">
            حذف
          </button>
        </form>
      </td>
    </tr>
  );
}

function CategoryTypeField() {
  return (
    <div className="min-w-[8rem]">
      <label className="mb-1.5 block text-sm font-semibold" htmlFor="create-type">
        نوع
      </label>
      <select id="create-type" name="type" className="field" defaultValue="product">
        {categoryTypes.map((t) => (
          <option key={t} value={t}>
            {categoryTypeLabels[t]}
          </option>
        ))}
      </select>
    </div>
  );
}

function Field({
  label,
  name,
  required,
  dir,
  className,
}: {
  label: string;
  name: string;
  required?: boolean;
  dir?: "ltr" | "rtl";
  className?: string;
}) {
  const id = `create-${name}`;
  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-semibold" htmlFor={id}>
        {label}
      </label>
      <input id={id} name={name} required={required} dir={dir} className="field" />
    </div>
  );
}