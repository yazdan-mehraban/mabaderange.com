"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function MediaUploadForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    const form = e.currentTarget;
    const formData = new FormData(form);
    setPending(true);
    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "آپلود ناموفق بود.");
        return;
      }
      setSuccess(`آپلود شد: ${data.url}`);
      form.reset();
      window.location.reload();
    } catch {
      setError("خطا در ارتباط با سرور.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-[1.2rem] border border-border bg-surface p-4">
      <h2 className="font-bold">آپلود تصویر</h2>
      <input type="file" name="file" accept="image/jpeg,image/png,image/webp,image/gif" required className="field" />
      <input type="text" name="alt" placeholder="متن جایگزین (alt)" className="field" />
      {error ? <p className="text-sm text-terracotta">{error}</p> : null}
      {success ? <p className="text-sm text-olive">{success}</p> : null}
      <Button type="submit" variant="primary" disabled={pending}>
        {pending ? "در حال آپلود..." : "آپلود"}
      </Button>
    </form>
  );
}
