"use client";

import type { Category, Product, ProductImage } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { PublishStatusSelect } from "@/components/admin/PublishStatusSelect";
import type { ActionState } from "@/lib/auth/guard";
import {
  createProductAction,
  updateProductAction,
} from "@/server/actions/products";

type ProductWithImages = Product & { images: ProductImage[] };

export function ProductForm({
  product,
  categories,
}: {
  product?: ProductWithImages;
  categories: Category[];
}) {
  const action = (product ? updateProductAction : createProductAction) as (
    prev: ActionState,
    formData: FormData,
  ) => Promise<ActionState>;
  const primary = product?.images.find((i) => i.isPrimary) || product?.images[0];

  return (
    <ActionForm action={action}>
      {product ? <input type="hidden" name="id" value={product.id} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="عنوان" name="title" defaultValue={product?.title} required />
        <Field label="نامک (slug)" name="slug" defaultValue={product?.slug} dir="ltr" />
        <Field label="SKU" name="sku" defaultValue={product?.sku || ""} dir="ltr" />
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="categoryId">
            دسته
          </label>
          <select
            id="categoryId"
            name="categoryId"
            className="field"
            defaultValue={product?.categoryId || ""}
          >
            <option value="">— بدون دسته —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <Field
          label="قیمت (تومان)"
          name="priceToman"
          type="number"
          defaultValue={product?.priceToman ?? ""}
        />
        <Field
          label="قیمت تخفیف"
          name="salePriceToman"
          type="number"
          defaultValue={product?.salePriceToman ?? ""}
        />
        <Field
          label="موجودی"
          name="stockQty"
          type="number"
          defaultValue={product?.stockQty ?? 0}
        />
        <PublishStatusSelect defaultValue={product?.status || "draft"} />
        <Field label="آدرس تصویر" name="imageUrl" defaultValue={primary?.url || ""} dir="ltr" />
        <Field label="alt تصویر" name="imageAlt" defaultValue={primary?.alt || ""} />
        <Field label="عنوان سئو" name="seoTitle" defaultValue={product?.seoTitle || ""} />
        <Field
          label="توضیح سئو"
          name="seoDescription"
          defaultValue={product?.seoDescription || ""}
        />
      </div>
      <TextArea
        label="توضیح کوتاه"
        name="shortDescription"
        defaultValue={product?.shortDescription || ""}
      />
      <TextArea
        label="توضیحات"
        name="description"
        defaultValue={product?.description || ""}
        rows={6}
      />
      <TextArea
        label="مشخصات"
        name="specifications"
        defaultValue={product?.specifications || ""}
        rows={4}
      />
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            name="trackInventory"
            defaultChecked={product?.trackInventory ?? true}
          />
          ردیابی موجودی
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="isFeatured" defaultChecked={product?.isFeatured ?? false} />
          ویژه
        </label>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            name="isAvailable"
            defaultChecked={product?.isAvailable ?? true}
          />
          موجود برای فروش
        </label>
      </div>
    </ActionForm>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  type = "text",
  dir,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  required?: boolean;
  type?: string;
  dir?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        dir={dir}
        className="field"
      />
    </div>
  );
}

function TextArea({
  label,
  name,
  defaultValue,
  rows = 3,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  rows?: number;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold" htmlFor={name}>
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        className="field resize-y"
      />
    </div>
  );
}
