import type { ArticleHeading } from "@/lib/types/public-content";

type TableOfContentsProps = {
  headings: ArticleHeading[];
};

export function TableOfContents({ headings }: TableOfContentsProps) {
  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="فهرست مطالب"
      className="rounded-[1.25rem] border border-border bg-surface/80 p-5"
    >
      <p className="mb-3 text-sm font-semibold text-charcoal">فهرست مطالب</p>
      <ol className="space-y-2 text-sm">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={heading.type === "h3" ? "ps-4 text-muted" : "text-charcoal"}
          >
            <a href={`#${heading.id}`} className="hover:text-turquoise">
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
