import { ServiceDetail } from "@/components/ServiceDetail";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

const service = getService("mobile-assembling-unit")!;

export const metadata = pageMetadata({
  title: service.title,
  description:
    "Mobile Assembling Unit page for AIM Solution. Service details are forthcoming and have not been supplied yet.",
  path: service.href,
});

export default function MobileAssemblingUnitPage() {
  return <ServiceDetail service={service} />;
}
