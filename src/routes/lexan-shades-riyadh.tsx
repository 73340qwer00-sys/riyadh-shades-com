import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { servicePages } from "@/lib/services";
import { site } from "@/lib/site";
import { pageHead } from "@/lib/seo";
const service = servicePages[3];
export const Route = createFileRoute("/lexan-shades-riyadh")({
  head: () => pageHead(service.path, `${service.title} | ${site.name}`, service.metaDescription),
  component: Page,
});
function Page() {
  return <ServicePage service={service} />;
}
