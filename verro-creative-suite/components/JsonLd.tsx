import { site } from "@/lib/seo";

export default function JsonLdHome() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": site.name,
    "applicationCategory": "MultimediaApplication",
    "operatingSystem": "Web",
    "url": site.siteUrl,
    "logo": site.logo,
    "description": site.description,
    "offers": {
      "@type": "Offer",
      "price": "0.00",
      "priceCurrency": "GBP"
    },
    "publisher": {
      "@type": "Organization",
      "name": site.name,
      "url": site.siteUrl
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
