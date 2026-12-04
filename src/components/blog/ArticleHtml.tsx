type ArticleHtmlProps = {
  html: string;
};

export function ArticleHtml({ html }: ArticleHtmlProps) {
  const trimmed = html.trim();
  if (!trimmed) {
    return <p className="text-muted">محتوای این مقاله به‌زودی تکمیل می‌شود.</p>;
  }

  return (
    <div
      className="prose-fa article-html max-w-none"
      dangerouslySetInnerHTML={{ __html: trimmed }}
    />
  );
}