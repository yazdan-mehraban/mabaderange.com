import { siteConfig } from "@/lib/site";

type JsonLdProps = {
  data?: Record<string, unknown>;
};

export function JsonLd({ data }: JsonLdProps) {
  const payload = data ?? {
    "@context": "https://schema.org",
    "@type": "ArtGallery",
    name: siteConfig.nameFa,
    alternateName: siteConfig.nameEn,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "fa",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
