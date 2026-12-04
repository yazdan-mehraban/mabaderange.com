"use client";

import type { Category, Course, EducationPackage, PackageCourse } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { PublishStatusSelect } from "@/components/admin/PublishStatusSelect";
import type { ActionState } from "@/lib/auth/guard";
import {
  createPackageAction,
  updatePackageAction,
} from "@/server/actions/settings";

type PackageWithCourses = EducationPackage & { courses: PackageCourse[] };

export function PackageForm({
  pkg,
  categories,
  courses,
}: {
  pkg?: PackageWithCourses;
  categories: Category[];
  courses: Course[];
}) {
  const action = (pkg ? updatePackageAction : createPackageAction) as (
    prev: ActionState,
    formData: FormData,
  ) => Promise<ActionState>;
  const selected = new Set(pkg?.courses.map((c) => c.courseId) || []);

  return (
    <ActionForm action={action}>
      {pkg ? <input type="hidden" name="id" value={pkg.id} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="title">عنوان</label>
          <input id="title" name="title" required defaultValue={pkg?.title} className="field" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="slug">نامک</label>
          <input id="slug" name="slug" defaultValue={pkg?.slug} className="field" dir="ltr" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="priceToman">قیمت</label>
          <input id="priceToman" name="priceToman" type="number" defaultValue={pkg?.priceToman ?? ""} className="field" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="salePriceToman">قیمت تخفیف</label>
          <input id="salePriceToman" name="salePriceToman" type="number" defaultValue={pkg?.salePriceToman ?? ""} className="field" />
        </div>
        <PublishStatusSelect defaultValue={pkg?.status || "draft"} />
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="categoryId">دسته</label>
          <select id="categoryId" name="categoryId" className="field" defaultValue={pkg?.categoryId || ""}>
            <option value="">— بدون دسته —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="thumbnailUrl">تصویر</label>
          <input id="thumbnailUrl" name="thumbnailUrl" defaultValue={pkg?.thumbnailUrl || ""} className="field" dir="ltr" />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-semibold" htmlFor="description">توضیحات</label>
        <textarea id="description" name="description" rows={5} defaultValue={pkg?.description || ""} className="field resize-y" />
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">دوره‌های پکیج</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {courses.map((course) => (
            <label key={course.id} className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" name="courseIds" value={course.id} defaultChecked={selected.has(course.id)} />
              {course.title}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="inline-flex items-center gap-2 text-sm">
        <input type="checkbox" name="isFeatured" defaultChecked={pkg?.isFeatured ?? false} />
        ویژه
      </label>
    </ActionForm>
  );
}
