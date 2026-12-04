"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { UserRole } from "@prisma/client";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export function AdminMobileNav({
  role,
  displayName,
}: {
  role: UserRole;
  displayName: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="rounded-xl border border-border bg-surface p-2"
        aria-label={open ? "بستن منو" : "باز کردن منو"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-charcoal/40"
            aria-label="بستن پس‌زمینه"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 end-0 w-[min(20rem,90vw)] bg-off-white shadow-soft">
            <div className="flex justify-end p-3">
              <button
                type="button"
                className="rounded-xl border border-border bg-surface p-2"
                aria-label="بستن منو"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div onClick={() => setOpen(false)}>
              <AdminSidebar role={role} displayName={displayName} />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
