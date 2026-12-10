import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { servicePages } from "@/lib/services";
import { pageHead } from "@/lib/seo";
import { site } from "@/lib/site";

const service = servicePages.find((item) => item.path === "/tile-roof-riyadh")!;

const serviceStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.title,
  description: service.metaDescription,
  serviceType: "تركيب قرميد أسطح",
  url: `${site.url}${service.path}`,
  image: `${site.url}${service.img}`,
  areaServed: { "@type": "City", name: site.city },
  provider: {
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    telephone: `+${site.whatsapp}`,
    address: {
      "@type": "PostalAddress",
      ...site.address,
      addressLocality: site.city,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
        ],
        opens: "08:00",
        closes: "22:00",
      },
    ],
  },
};

export const Route = createFileRoute("/tile-roof-riyadh")({
  head: () => ({
    ...pageHead(
      service.path,
      `${service.title} | ترميم وعزل أسطح القرميد | ${site.name}`,
      service.metaDescription,
      service.img,
    ),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceStructuredData) },
    ],
  }),
  component: Page,
});

function Page() {
  return <ServicePage service={service} />;
}
