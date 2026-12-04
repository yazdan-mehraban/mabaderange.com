import { connection } from "next/server";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdminPermission } from "@/lib/auth/guard";
import { prisma } from "@/lib/db";

export default async function NewProductPage() {
  await connection();
  await requireAdminPermission("products:manage");
  const categories = await prisma.category.findMany({
    where: { type: "product" },
    orderBy: { name: "asc" },
  });
  return (
    <div>
      <AdminPageHeader title="محصول جدید" description="ایجاد اثر جدید در فروشگاه" />
      <ProductForm categories={categories} />
    </div>
  );
}
