import { notFound } from "next/navigation";
import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { deleteArticleAction } from "@/server/actions/articles";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  await requireAdminPermission("blog:manage");
  const { id } = await params;
  const [article, categories] = await Promise.all([
    prisma.article.findUnique({ where: { id } }),
    prisma.category.findMany({ where: { type: "article" }, orderBy: { name: "asc" } }),
  ]);
  if (!article) notFound();
  return (
    <div className="space-y-6">
      <AdminPageHeader title="ویرایش مقاله" description={article.title} />
      <ArticleForm article={article} categories={categories} />
      <form action={deleteArticleAction}>
        <input type="hidden" name="id" value={article.id} />
        <ConfirmSubmit message="حذف مقاله؟" type="submit" className="btn btn-ghost text-terracotta">
          حذف مقاله
        </ConfirmSubmit>
      </form>
    </div>
  );
}
