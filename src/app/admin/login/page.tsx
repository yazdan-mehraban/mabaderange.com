"use client";

import { useActionState } from "react";
import { BrandWordmark } from "@/components/brand/BrandWordmark";
import { Button } from "@/components/ui/Button";
import { loginAction, type AuthActionState } from "@/server/actions/auth";

const initial: AuthActionState = {};

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, initial);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-[1.6rem] border border-border bg-surface p-8 shadow-soft">
        <div className="mb-8 text-center">
          <BrandWordmark asLink={false} size="lg" className="justify-center" />
          <h1 className="mt-4 text-2xl font-bold">ورود به پنل مدیریت</h1>
          <p className="mt-2 text-sm text-muted">فقط برای مدیران مجاز معبد رنگ</p>
        </div>

        <form action={formAction} className="space-y-4">
          <div>
            <label htmlFor="username" className="mb-1 block text-sm font-semibold">
              نام کاربری
            </label>
            <input
              id="username"
              name="username"
              autoComplete="username"
              required
              className="field"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-semibold">
              رمز عبور
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="field"
            />
          </div>

          {state.error ? (
            <p className="rounded-xl bg-terracotta/10 px-3 py-2 text-sm text-terracotta" role="alert">
              {state.error}
            </p>
          ) : null}

          <Button type="submit" variant="primary" className="w-full" disabled={pending}>
            {pending ? "در حال ورود..." : "ورود"}
          </Button>
        </form>
      </div>
    </main>
  );
}
