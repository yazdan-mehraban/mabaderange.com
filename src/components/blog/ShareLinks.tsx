"use client";

import { Link2, Send, Share2 } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/lib/site";

type ShareLinksProps = {
  title: string;
  slug: string;
};

export function ShareLinks({ title, slug }: ShareLinksProps) {
  const url = `${siteConfig.url}/blog/${slug}`;
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const telegramHref = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal">
        <Share2 className="h-4 w-4" strokeWidth={1.75} aria-hidden />
        اشتراک‌گذاری
      </span>
      <a
        href={telegramHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-charcoal transition hover:border-turquoise hover:text-turquoise"
        aria-label="اشتراک در تلگرام"
      >
        <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden />
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-3 text-sm text-charcoal transition hover:border-turquoise hover:text-turquoise"
        aria-label="کپی لینک مقاله"
      >
        <Link2 className="h-4 w-4" strokeWidth={1.75} aria-hidden />
        {copied ? "کپی شد" : "کپی لینک"}
      </button>
    </div>
  );
}
