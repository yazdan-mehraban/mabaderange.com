"use client";

import { ActionForm } from "@/components/admin/ActionForm";
import { updateHomepageAction } from "@/server/actions/settings";

export type HomepageSettingsValues = {
  heroTitle: string;
  heroDescription?: string;
  heroImage?: string;
};

export function HomepageSettingsForm({ values }: { values: HomepageSettingsValues }) {
  return (
    <ActionForm
      action={updateHomepageAction}
      className="max-w-2xl space-y-4 rounded-[1.2rem] border border-border bg-surface p-5"
    >
      <Field label="عنوان قهرمان (Hero)" name="heroTitle" defaultValue={values.heroTitle} required />
      <TextArea
        label="توضیح قهرمان"
        name="heroDescription"
        defaultValue={values.heroDescription || ""}
        rows={4}
      />
      <Field
        label="آدرس تصویر قهرمان"
        name="heroImage"
        defaultValue={values.heroImage || ""}
        dir="ltr"
        placeholder="/images/hero/..."
      />
    </ActionForm>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  dir,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  dir?: "ltr" | "rtl";
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        defaultValue={defaultValue}
        required={required}
        dir={dir}
        placeholder={placeholder}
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