type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  className?: string;
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  className = "",
  as: Tag = "h2",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto items-center" : "text-start";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignClass} ${className}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <Tag className="text-balance text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
        {title}
      </Tag>
      {description ? (
        <p className="text-pretty text-base leading-8 text-muted sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
