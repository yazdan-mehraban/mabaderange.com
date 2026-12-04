import type {
  MessageStatus,
  OrderStatus,
  PaymentStatus,
  PublishStatus,
  UserRole,
} from "@prisma/client";

export const publishStatusLabels: Record<PublishStatus, string> = {
  draft: "پیش‌نویس",
  published: "منتشرشده",
  archived: "بایگانی",
};

export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: "در انتظار",
  processing: "در حال پردازش",
  paid: "پرداخت‌شده",
  shipped: "ارسال‌شده",
  completed: "تکمیل‌شده",
  cancelled: "لغوشده",
  refunded: "مستردشده",
};

export const paymentStatusLabels: Record<PaymentStatus, string> = {
  unpaid: "پرداخت‌نشده",
  pending: "در انتظار پرداخت",
  paid: "پرداخت‌شده",
  failed: "ناموفق",
  refunded: "مستردشده",
};

export const messageStatusLabels: Record<MessageStatus, string> = {
  unread: "خوانده‌نشده",
  read: "خوانده‌شده",
  archived: "بایگانی",
};

export const roleLabels: Record<UserRole, string> = {
  super_admin: "مدیر ارشد",
  content_manager: "مدیر محتوا",
};

export const categoryTypeLabels = {
  product: "محصول",
  article: "مقاله",
  course: "دوره",
  package: "پکیج",
} as const;
