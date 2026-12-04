import { connection } from "next/server";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { updateHomepageAction } from "@/server/actions/settings";

type HomepageValue = {
  heroTitle?: string;
  heroDescription?: string;
  heroImage?: string;
};

export default async function AdminHomepagePage() {
  await connection();
  await requireAdminPermission("homepage:manage");
  const setting = await prisma.siteSetting.findUnique({ where: { key: "homepage" } });
  const value = (setting?.value || {}) as HomepageValue;

  return (
    <div>
      <AdminPageHeader title="محتوای صفحه اصلی" description="ویرایش هیرو و پیام اصلی" />
      <ActionForm action={updateHomepageAction}>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="heroTitle">عنوان هیرو</label>
          <input id="heroTitle" name="heroTitle" required defaultValue={value.heroTitle || "معبد رنگ"} className="field" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="heroDescription">توضیح</label>
          <textarea id="heroDescription" name="heroDescription" rows={4} defaultValue={value.heroDescription || ""} className="field resize-y" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="heroImage">تصویر هیرو</label>
          <input id="heroImage" name="heroImage" defaultValue={value.heroImage || ""} className="field" dir="ltr" />
        </div>
      </ActionForm>
    </div>
  );
}
