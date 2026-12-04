import { notFound } from "next/navigation";
import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";
import { deleteProductAction } from "@/server/actions/products";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  await requireAdminPermission("products:manage");
  const { id } = await params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id }, include: { images: true } }),
    prisma.category.findMany({ where: { type: "product" }, orderBy: { name: "asc" } }),
  ]);
  if (!product) notFound();

  return (
    <div className="space-y-6">
      <AdminPageHeader title="ویرایش محصول" description={product.title} />
      <ProductForm product={product} categories={categories} />
      <form action={deleteProductAction}>
        <input type="hidden" name="id" value={product.id} />
        <ConfirmSubmit message="حذف قطعی محصول؟" type="submit" className="btn btn-ghost text-terracotta">
          حذف محصول
        </ConfirmSubmit>
      </form>
    </div>
  );
}
