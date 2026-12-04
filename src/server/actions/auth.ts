"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { writeAuditLog } from "@/lib/auth/audit";
import { hashPassword, isStrongPassword, verifyPassword } from "@/lib/auth/password";
import { isLoginRateLimited, recordLoginAttempt } from "@/lib/auth/rate-limit";
import { getAdminSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

const loginSchema = z.object({
  username: z.string().trim().min(2).max(64),
  password: z.string().min(1).max(200),
});

async function clientIp() {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown"
  );
}

export type AuthActionState = {
  error?: string;
  success?: string;
};

export async function loginAction(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: "نام کاربری یا رمز عبور نامعتبر است." };
  }

  const { username, password } = parsed.data;
  const ip = await clientIp();

  if (await isLoginRateLimited(username, ip)) {
    return {
      error: "تعداد تلاش‌های ناموفق زیاد است. ۱۵ دقیقه بعد دوباره تلاش کنید.",
    };
  }

  const user = await prisma.user.findUnique({ where: { username } });
  const ok =
    !!user &&
    user.isActive &&
    (await verifyPassword(password, user.passwordHash));

  await recordLoginAttempt({ username, ip, success: ok });

  if (!ok || !user) {
    return { error: "نام کاربری یا رمز عبور اشتباه است." };
  }

  const session = await getAdminSession();
  session.user = {
    id: user.id,
    username: user.username,
    role: user.role,
    displayName: user.displayName,
    mustChangePassword: user.mustChangePassword,
  };
  await session.save();

  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  await writeAuditLog({
    userId: user.id,
    action: "auth.login",
    ip,
  });

  if (user.mustChangePassword) {
    redirect("/admin/change-password");
  }
  redirect("/admin");
}

export async function logoutAction() {
  const session = await getAdminSession();
  const userId = session.user?.id;
  session.destroy();
  if (userId) {
    await writeAuditLog({ userId, action: "auth.logout" });
  }
  redirect("/admin/login");
}

export async function changePasswordAction(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const session = await getAdminSession();
  if (!session.user) {
    redirect("/admin/login");
  }

  const currentPassword = String(formData.get("currentPassword") || "");
  const newPassword = String(formData.get("newPassword") || "");
  const confirmPassword = String(formData.get("confirmPassword") || "");

  if (newPassword !== confirmPassword) {
    return { error: "تکرار رمز جدید یکسان نیست." };
  }
  if (!isStrongPassword(newPassword) || newPassword.length < 12) {
    return {
      error: "رمز جدید باید حداقل ۱۲ نویسه و شامل حرف و عدد باشد.",
    };
  }

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) {
    return { error: "کاربر یافت نشد." };
  }

  const valid = await verifyPassword(currentPassword, user.passwordHash);
  if (!valid) {
    return { error: "رمز فعلی اشتباه است." };
  }

  const passwordHash = await hashPassword(newPassword);
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash, mustChangePassword: false },
  });

  session.user.mustChangePassword = false;
  await session.save();

  await writeAuditLog({
    userId: user.id,
    action: "auth.password_changed",
    ip: await clientIp(),
  });

  redirect("/admin");
}
