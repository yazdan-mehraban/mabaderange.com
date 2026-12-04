import Link from "next/link";
import { connection } from "next/server";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { can } from "@/lib/auth/permissions";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { updateSiteSettingsAction } from "@/server/actions/settings";

type SiteValue = {
  titleFa?: string;
  titleEn?: string;
  tagline?: string;
  description?: string;
  email?: string;
  phone?: string;
  address?: string;
  instagram?: string;
  telegram?: string;
};

export default async function AdminSettingsPage() {
  await connection();
  const user = await requireAdminPermission("settings:manage");
  const setting = await prisma.siteSetting.findUnique({ where: { key: "site" } });
  const value = (setting?.value || {}) as SiteValue;

  return (
    <div className="space-y-6">
      <AdminPageHeader title="تنظیمات" description="اطلاعات تماس و شبکه‌های اجتماعی" />
      {can(user.role, "users:manage") ? (
        <Link href="/admin/users" className="text-link text-sm font-semibold">
          مدیریت کاربران (فقط مدیر ارشد)
        </Link>
      ) : null}
      <ActionForm action={updateSiteSettingsAction}>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="titleFa">نام فارسی</label>
            <input id="titleFa" name="titleFa" required defaultValue={value.titleFa || "معبد رنگ"} className="field" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="titleEn">نام انگلیسی</label>
            <input id="titleEn" name="titleEn" defaultValue={value.titleEn || ""} className="field" dir="ltr" />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="tagline">شعار</label>
            <input id="tagline" name="tagline" defaultValue={value.tagline || ""} className="field" />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="description">توضیح</label>
            <textarea id="description" name="description" rows={3} defaultValue={value.description || ""} className="field resize-y" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="email">ایمیل</label>
            <input id="email" name="email" defaultValue={value.email || ""} className="field" dir="ltr" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="phone">تلفن</label>
            <input id="phone" name="phone" defaultValue={value.phone || ""} className="field" dir="ltr" />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="address">آدرس</label>
            <textarea id="address" name="address" rows={2} defaultValue={value.address || ""} className="field resize-y" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="instagram">اینستاگرام</label>
            <input id="instagram" name="instagram" defaultValue={value.instagram || ""} className="field" dir="ltr" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="telegram">تلگرام</label>
            <input id="telegram" name="telegram" defaultValue={value.telegram || ""} className="field" dir="ltr" />
          </div>
        </div>
      </ActionForm>
    </div>
  );
}
