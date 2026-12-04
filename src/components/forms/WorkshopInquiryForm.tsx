"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import {
  submitWorkshopInquiry,
  type WorkshopInquiryState,
} from "@/server/actions/workshop-inquiries";

const initial: WorkshopInquiryState = {};

export function WorkshopInquiryForm() {
  const [state, formAction, pending] = useActionState(submitWorkshopInquiry, initial);

  if (state.success) {
    return (
      <div className="organic-panel border border-border bg-surface px-6 py-8">
        <p className="text-lg font-semibold text-olive">درخواست شما ثبت شد</p>
        <p className="mt-2 text-muted">
          تیم معبد رنگ به‌زودی برای هماهنگی زمان کارگاه با شما تماس می‌گیرد.
        </p>
        <form action={formAction}>
          <Button
            type="button"
            variant="secondary"
            className="mt-5"
            onClick={() => window.location.reload()}
          >
            درخواست جدید
          </Button>
        </form>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <div>
        <label htmlFor="ws-name" className="mb-1.5 block text-sm font-medium">
          نام
        </label>
        <input
          id="ws-name"
          name="name"
          required
          className={`field ${state.fieldErrors?.name ? "field-error" : ""}`}
        />
        {state.fieldErrors?.name ? (
          <p className="mt-1 text-sm text-terracotta">{state.fieldErrors.name}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="ws-phone" className="mb-1.5 block text-sm font-medium">
          شماره تماس
        </label>
        <input
          id="ws-phone"
          name="phone"
          required
          className={`field ${state.fieldErrors?.phone ? "field-error" : ""}`}
          inputMode="tel"
          dir="ltr"
        />
        {state.fieldErrors?.phone ? (
          <p className="mt-1 text-sm text-terracotta">{state.fieldErrors.phone}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="ws-type" className="mb-1.5 block text-sm font-medium">
          نوع کارگاه
        </label>
        <select id="ws-type" name="workshopType" className="field" defaultValue="آشنایی یک‌روزه">
          <option>آشنایی یک‌روزه</option>
          <option>لعاب و پرداخت</option>
          <option>گروهی / خصوصی</option>
          <option>سایر</option>
        </select>
      </div>

      <div>
        <label htmlFor="ws-time" className="mb-1.5 block text-sm font-medium">
          زمان پیشنهادی
        </label>
        <input
          id="ws-time"
          name="preferredTime"
          required
          className={`field ${state.fieldErrors?.preferredTime ? "field-error" : ""}`}
          placeholder="مثلاً آخر هفته‌ها / عصرها"
        />
        {state.fieldErrors?.preferredTime ? (
          <p className="mt-1 text-sm text-terracotta">{state.fieldErrors.preferredTime}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="ws-notes" className="mb-1.5 block text-sm font-medium">
          توضیحات
        </label>
        <textarea id="ws-notes" name="notes" rows={4} className="field resize-y" />
      </div>

      {state.error ? <p className="text-sm text-terracotta">{state.error}</p> : null}

      <Button type="submit" variant="primary" disabled={pending}>
        {pending ? "در حال ارسال..." : "ارسال درخواست کارگاه"}
      </Button>
    </form>
  );
}
