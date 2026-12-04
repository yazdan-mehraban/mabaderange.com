"use client";

import { ActionForm } from "@/components/admin/ActionForm";
import { updateSiteSettingsAction } from "@/server/actions/settings";

export type SiteSettingsValues = {
  titleFa: string;
  titleEn?: string;
  tagline?: string;
  description?: string;
  email?: string;
  phone?: string;
  address?: string;
  instagram?: string;
  telegram?: string;
};

export function SiteSettingsForm({ values }: { values: SiteSettingsValues }) {
  return (
    <ActionForm
      action={updateSiteSettingsAction}
      className="max-w-2xl space-y-4 rounded-[1.2rem] border border-border bg-surface p-5"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="نام فارسی سایت" name="titleFa" defaultValue={values.titleFa} required />
        <Field label="نام انگلیسی" name="titleEn" defaultValue={values.titleEn || ""} dir="ltr" />
      </div>
      <Field label="شعار" name="tagline" defaultValue={values.tagline || ""} />
      <TextArea label="توضیح کوتاه" name="description" defaultValue={values.description || ""} rows={3} />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="ایمیل" name="email" defaultValue={values.email || ""} dir="ltr" type="email" />
        <Field label="تلفن" name="phone" defaultValue={values.phone || ""} dir="ltr" />
      </div>
      <TextArea label="آدرس" name="address" defaultValue={values.address || ""} rows={2} />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="اینستاگرام" name="instagram" defaultValue={values.instagram || ""} dir="ltr" />
        <Field label="تلگرام" name="telegram" defaultValue={values.telegram || ""} dir="ltr" />
      </div>
    </ActionForm>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  dir,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  dir?: "ltr" | "rtl";
  type?: string;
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