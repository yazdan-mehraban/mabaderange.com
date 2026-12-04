"use client";

import { useActionState, type ReactNode } from "react";
import type { ActionState } from "@/lib/auth/guard";

type ActionFormProps = {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  children: ReactNode;
  className?: string;
  submitLabel?: string;
  pendingLabel?: string;
};

export function ActionForm({
  action,
  children,
  className = "space-y-4",
  submitLabel = "ذخیره",
  pendingLabel = "در حال ذخیره...",
}: ActionFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className={className}>
      {children}
      {state.error ? (
        <p className="rounded-xl bg-terracotta/10 px-3 py-2 text-sm text-terracotta" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.success ? (
        <p className="rounded-xl bg-olive/10 px-3 py-2 text-sm text-olive" role="status">
          {state.success}
        </p>
      ) : null}
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? pendingLabel : submitLabel}
      </button>
    </form>
  );
}
