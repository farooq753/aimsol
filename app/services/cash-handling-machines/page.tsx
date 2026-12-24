import { ServiceDetail } from "@/components/ServiceDetail";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

const service = getService("cash-handling-machines")!;

export const metadata = pageMetadata({
  title: service.title,
  description: service.summary,
  path: service.href,
});

export default function CashHandlingPage() {
  return <ServiceDetail service={service} />;
}
