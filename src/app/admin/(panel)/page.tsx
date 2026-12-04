import Link from "next/link";
import { connection } from "next/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { prisma } from "@/lib/db";
import { toPersianDigits } from "@/lib/format";

export const instant = false;

export default async function AdminDashboardPage() {
  await connection();

  const [
    products,
    articlesPublished,
    articlesDraft,
    courses,
    packages,
    workshops,
    orders,
    pendingOrders,
    customers,
    unreadMessages,
    recentOrders,
    recentLogs,
    lowStock,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.article.count({ where: { status: "published" } }),
    prisma.article.count({ where: { status: "draft" } }),
    prisma.course.count(),
    prisma.educationPackage.count(),
    prisma.workshop.count(),
    prisma.order.count(),
    prisma.order.count({ where: { status: "pending" } }),
    prisma.customer.count(),
    prisma.contactMessage.count({ where: { status: "unread" } }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { customer: true },
    }),
    prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      include: { user: true },
    }),
    prisma.product.findMany({
      where: {
        trackInventory: true,
        stockQty: { lte: 3 },
        status: { not: "archived" },
      },
      orderBy: { stockQty: "asc" },
      take: 5,
    }),
  ]);

  const stats = [
    { label: "محصولات", value: products, href: "/admin/products" },
    { label: "مقالات منتشرشده", value: articlesPublished, href: "/admin/blog" },
    { label: "پیش‌نویس مقالات", value: articlesDraft, href: "/admin/blog" },
    { label: "دوره‌ها", value: courses, href: "/admin/courses" },
    { label: "پکیج‌ها", value: packages, href: "/admin/packages" },
    { label: "کارگاه‌ها", value: workshops, href: "/admin/workshops" },
    { label: "سفارش‌ها", value: orders, href: "/admin/orders" },
    { label: "سفارش در انتظار", value: pendingOrders, href: "/admin/orders" },
    { label: "مشتریان", value: customers, href: "/admin/customers" },
    { label: "پیام خوانده‌نشده", value: unreadMessages, href: "/admin/messages" },
  ];

  return (
    <div className="space-y-8">
      <SectionHeading
        as="h1"
        eyebrow="پنل معبد رنگ"
        title="داشبورد"
        description="نمای کلی از وضعیت واقعی پایگاه‌داده. اعداد ساختگی نمایش داده نمی‌شوند."
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-[1.2rem] border border-border bg-surface p-4 transition hover:border-turquoise"
          >
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-turquoise">
              {toPersianDigits(stat.value)}
            </p>
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/admin/products/new" className="btn btn-primary">
          محصول جدید
        </Link>
        <Link href="/admin/blog/new" className="btn btn-secondary">
          مقاله جدید
        </Link>
        <Link href="/admin/courses/new" className="btn btn-ghost">
          دوره جدید
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-[1.2rem] border border-border bg-surface p-5">
          <h2 className="text-lg font-bold">سفارش‌های اخیر</h2>
          {recentOrders.length === 0 ? (
            <p className="mt-4 text-sm text-muted">هنوز سفارشی ثبت نشده است.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {recentOrders.map((order) => (
                <li key={order.id} className="flex items-center justify-between text-sm">
                  <Link href={`/admin/orders/${order.id}`} className="text-link">
                    {order.orderNumber}
                  </Link>
                  <span className="text-muted">{order.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-[1.2rem] border border-border bg-surface p-5">
          <h2 className="text-lg font-bold">هشدار موجودی کم</h2>
          {lowStock.length === 0 ? (
            <p className="mt-4 text-sm text-muted">محصول کم‌موجودی ثبت نشده است.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {lowStock.map((product) => (
                <li key={product.id} className="flex items-center justify-between text-sm">
                  <Link href={`/admin/products/${product.id}`} className="text-link">
                    {product.title}
                  </Link>
                  <span className="text-terracotta">
                    {toPersianDigits(product.stockQty)} عدد
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="rounded-[1.2rem] border border-border bg-surface p-5">
        <h2 className="text-lg font-bold">فعالیت‌های اخیر</h2>
        {recentLogs.length === 0 ? (
          <p className="mt-4 text-sm text-muted">هنوز فعالیتی ثبت نشده است.</p>
        ) : (
          <ul className="mt-4 space-y-2 text-sm">
            {recentLogs.map((log) => (
              <li key={log.id} className="flex flex-wrap gap-2 border-b border-border/70 py-2">
                <span className="font-semibold">{log.action}</span>
                <span className="text-muted">
                  {log.user?.displayName || "سیستم"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
