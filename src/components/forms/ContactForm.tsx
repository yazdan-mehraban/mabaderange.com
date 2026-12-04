"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { submitContactMessage, type ContactActionState } from "@/server/actions/contact";

const initial: ContactActionState = {};

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactMessage, initial);

  if (state.success) {
    return (
      <div className="organic-panel border border-border bg-surface px-6 py-8">
        <p className="text-lg font-semibold text-turquoise">پیام شما ثبت شد</p>
        <p className="mt-2 text-muted">
          پیام در پنل مدیریت معبد رنگ ذخیره شد و به‌زودی بررسی می‌شود.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
          نام
        </label>
        <input id="contact-name" name="name" required className="field" autoComplete="name" />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
          ایمیل
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          className="field"
          autoComplete="email"
          dir="ltr"
        />
      </div>
      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium">
          موضوع
        </label>
        <input id="contact-subject" name="subject" required className="field" />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
          پیام
        </label>
        <textarea id="contact-message" name="message" required rows={5} className="field resize-y" />
      </div>
      {state.error ? (
        <p className="text-sm text-terracotta" role="alert">
          {state.error}
        </p>
      ) : null}
      <Button type="submit" variant="primary" disabled={pending}>
        {pending ? "در حال ارسال..." : "ارسال پیام"}
      </Button>
    </form>
  );
}
