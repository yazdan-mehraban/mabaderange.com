"use client";

import type { Category, Course } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { PublishStatusSelect } from "@/components/admin/PublishStatusSelect";
import type { ActionState } from "@/lib/auth/guard";
import {
  createCourseAction,
  updateCourseAction,
} from "@/server/actions/courses";

export function CourseForm({
  course,
  categories,
}: {
  course?: Course;
  categories: Category[];
}) {
  const action = (course ? updateCourseAction : createCourseAction) as (
    prev: ActionState,
    formData: FormData,
  ) => Promise<ActionState>;

  return (
    <ActionForm action={action}>
      {course ? <input type="hidden" name="id" value={course.id} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="عنوان" name="title" defaultValue={course?.title} required />
        <Field label="نامک" name="slug" defaultValue={course?.slug} dir="ltr" />
        <Field label="سطح" name="level" defaultValue={course?.level || ""} />
        <Field label="مدت" name="duration" defaultValue={course?.duration || ""} />
        <Field label="فرمت" name="format" defaultValue={course?.format || ""} />
        <Field
          label="مدرس"
          name="instructorName"
          defaultValue={course?.instructorName || ""}
        />
        <Field
          label="قیمت"
          name="priceToman"
          type="number"
          defaultValue={course?.priceToman ?? ""}
        />
        <Field
          label="قیمت تخفیف"
          name="salePriceToman"
          type="number"
          defaultValue={course?.salePriceToman ?? ""}
        />
        <PublishStatusSelect defaultValue={course?.status || "draft"} />
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="categoryId">
            دسته
          </label>
          <select
            id="categoryId"
            name="categoryId"
            className="field"
            defaultValue={course?.categoryId || ""}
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
          label="تصویر بندانگشتی"
          name="thumbnailUrl"
          defaultValue={course?.thumbnailUrl || ""}
          dir="ltr"
        />
        <Field
          label="تصویر پرومو"
          name="promoImageUrl"
          defaultValue={course?.promoImageUrl || ""}
          dir="ltr"
        />
      </div>
      <TextArea
        label="توضیح کوتاه"
        name="shortDescription"
        defaultValue={course?.shortDescription || ""}
      />
      <TextArea
        label="توضیحات"
        name="description"
        defaultValue={course?.description || ""}
        rows={6}
      />
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="isFree" defaultChecked={course?.isFree ?? false} />
          رایگان
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="isFeatured" defaultChecked={course?.isFeatured ?? false} />
          ویژه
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
