import { getIronSession, type SessionOptions } from "iron-session";
import { cookies } from "next/headers";
import type { UserRole } from "@prisma/client";

export type SessionUser = {
  id: string;
  username: string;
  role: UserRole;
  displayName: string;
  mustChangePassword: boolean;
};

export type AdminSessionData = {
  user?: SessionUser;
};

function getSessionPassword(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must be set and at least 32 characters.");
  }
  return secret;
}

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_SECRET || "development-only-placeholder-secret-32chars",
  cookieName: "mabaderang_admin_session",
  cookieOptions: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  },
};

export async function getAdminSession() {
  const cookieStore = await cookies();
  // Ensure runtime uses real secret (sessionOptions is evaluated at import)
  return getIronSession<AdminSessionData>(cookieStore, {
    ...sessionOptions,
    password: getSessionPassword(),
  });
}

export async function requireAdminSession(roles?: UserRole[]) {
  const session = await getAdminSession();
  if (!session.user) {
    return { session: null, error: "unauthorized" as const };
  }
  if (roles && !roles.includes(session.user.role)) {
    return { session, error: "forbidden" as const };
  }
  return { session, error: null };
}
