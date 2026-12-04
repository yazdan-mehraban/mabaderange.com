"use client";

import type { Workshop } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { PublishStatusSelect } from "@/components/admin/PublishStatusSelect";
import type { ActionState } from "@/lib/auth/guard";
import {
  createWorkshopAction,
  updateWorkshopAction,
} from "@/server/actions/workshops";

export function WorkshopForm({ workshop }: { workshop?: Workshop }) {
  const action = (workshop ? updateWorkshopAction : createWorkshopAction) as (
    prev: ActionState,
    formData: FormData,
  ) => Promise<ActionState>;

  return (
    <ActionForm action={action}>
      {workshop ? <input type="hidden" name="id" value={workshop.id} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="title">
            عنوان
          </label>
          <input
            id="title"
            name="title"
            required
            defaultValue={workshop?.title}
            className="field"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="slug">
            نامک
          </label>
          <input
            id="slug"
            name="slug"
            defaultValue={workshop?.slug}
            className="field"
            dir="ltr"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="location">
            مکان
          </label>
          <input
            id="location"
            name="location"
            defaultValue={workshop?.location || ""}
            className="field"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="capacity">
            ظرفیت
          </label>
          <input
            id="capacity"
            name="capacity"
            type="number"
            defaultValue={workshop?.capacity ?? ""}
            className="field"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="priceToman">
            قیمت
          </label>
          <input
            id="priceToman"
            name="priceToman"
            type="number"
            defaultValue={workshop?.priceToman ?? ""}
            className="field"
          />
        </div>
        <PublishStatusSelect defaultValue={workshop?.status || "draft"} />
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="imageUrl">
            تصویر
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            defaultValue={workshop?.imageUrl || ""}
            className="field"
            dir="ltr"
          />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-semibold" htmlFor="summary">
          خلاصه
        </label>
        <textarea
          id="summary"
          name="summary"
          rows={3}
          defaultValue={workshop?.summary || ""}
          className="field resize-y"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-semibold" htmlFor="description">
          توضیحات
        </label>
        <textarea
          id="description"
          name="description"
          rows={6}
          defaultValue={workshop?.description || ""}
          className="field resize-y"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-semibold" htmlFor="scheduleNote">
          زمان‌بندی
        </label>
        <textarea
          id="scheduleNote"
          name="scheduleNote"
          rows={2}
          defaultValue={workshop?.scheduleNote || ""}
          className="field resize-y"
        />
      </div>
      <label className="inline-flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="registrationOpen"
          defaultChecked={workshop?.registrationOpen ?? true}
        />
        ثبت‌نام باز است
      </label>
    </ActionForm>
  );
}
