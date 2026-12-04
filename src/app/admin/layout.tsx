import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "پنل مدیریت | معبد رنگ",
    template: "%s | پنل معبد رنگ",
  },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-screen bg-off-white">{children}</div>;
}
