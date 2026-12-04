"use client";

import { useActionState } from "react";
import { BrandWordmark } from "@/components/brand/BrandWordmark";
import { Button } from "@/components/ui/Button";
import { changePasswordAction, type AuthActionState } from "@/server/actions/auth";

const initial: AuthActionState = {};

export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState(changePasswordAction, initial);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-[1.6rem] border border-border bg-surface p-8 shadow-soft">
        <div className="mb-8 text-center">
          <BrandWordmark asLink={false} size="md" className="justify-center" />
          <h1 className="mt-4 text-2xl font-bold">تغییر رمز عبور</h1>
          <p className="mt-2 text-sm text-muted">
            برای ادامه کار با پنل، باید رمز اولیه را تغییر دهید.
          </p>
        </div>

        <form action={formAction} className="space-y-4">
          <div>
            <label htmlFor="currentPassword" className="mb-1.5 block text-sm font-semibold">
              رمز فعلی
            </label>
            <input
              id="currentPassword"
              name="currentPassword"
              type="password"
              required
              className="field"
            />
          </div>
          <div>
            <label htmlFor="newPassword" className="mb-1.5 block text-sm font-semibold">
              رمز جدید
            </label>
            <input
              id="newPassword"
              name="newPassword"
              type="password"
              required
              minLength={12}
              className="field"
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-semibold">
              تکرار رمز جدید
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              minLength={12}
              className="field"
            />
          </div>

          {state.error ? (
            <p className="rounded-xl bg-terracotta/10 px-3 py-2 text-sm text-terracotta" role="alert">
              {state.error}
            </p>
          ) : null}

          <Button type="submit" variant="primary" className="w-full" disabled={pending}>
            {pending ? "در حال ذخیره..." : "ذخیره رمز جدید"}
          </Button>
        </form>
      </div>
    </main>
  );
}
