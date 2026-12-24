import { ServiceDetail } from "@/components/ServiceDetail";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

const service = getService("atm-site-renovation")!;

export const metadata = pageMetadata({
  title: service.title,
  description: service.summary,
  path: service.href,
});

export default function AtmRenovationPage() {
  return <ServiceDetail service={service} />;
}
