import { site } from "@/lib/site";

export function pageHead(path: "/" | "/about" | "/sandwich-panel-riyadh" | "/campaign-keywords" | "/privacy", title: string, description: string) {
  const url = `${site.url}${path === "/" ? "/" : path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "ar_SA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function businessStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.tagline,
    url: `${site.url}/`,
    telephone: `+${site.whatsapp}`,
    address: {
      "@type": "PostalAddress",
      ...site.address,
      addressLocality: site.city,
    },
    areaServed: { "@type": "City", name: site.city },
  };
}