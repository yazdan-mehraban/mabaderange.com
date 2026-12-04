import type { ContentBlock } from "@/content/blog";

type ArticleBodyProps = {
  content: ContentBlock[];
};

export function ArticleBody({ content }: ArticleBodyProps) {
  return (
    <div className="prose-fa space-y-5 text-[1.05rem] leading-9 text-charcoal">
      {content.map((block, index) => {
        if (block.type === "p") {
          return <p key={`p-${index}`}>{block.text}</p>;
        }
        if (block.type === "h2") {
          return (
            <h2 key={block.id} id={block.id} className="scroll-mt-28 pt-4 text-2xl font-bold">
              {block.text}
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3 key={block.id} id={block.id} className="scroll-mt-28 pt-2 text-xl font-bold">
              {block.text}
            </h3>
          );
        }
        return (
          <ul key={`ul-${index}`} className="list-disc space-y-2 pr-5 text-muted">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}
