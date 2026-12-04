import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";

export default async function NewArticlePage() {
  await connection();
  await requireAdminPermission("blog:manage");
  const categories = await prisma.category.findMany({
    where: { type: "article" },
    orderBy: { name: "asc" },
  });
  return (
    <div>
      <AdminPageHeader title="مقاله جدید" />
      <ArticleForm categories={categories} />
    </div>
  );
}
