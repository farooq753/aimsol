import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IllustrativeImage } from "@/components/IllustrativeImage";
import type { ServiceItem } from "@/content/services";

export function ServiceCard({
  service,
  icon,
}: {
  service: ServiceItem;
  icon: React.ReactNode;
}) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <IllustrativeImage
        src={service.image.src}
        alt={service.image.alt}
        className="[&>div]:aspect-[16/10]"
        caption={false}
      />
      <div className="p-6">
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-mist text-corporate">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-ink">{service.shortTitle}</h3>
        <p className="mt-3 text-sm leading-7 text-muted">{service.summary}</p>
        <Link
          href={service.href}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-corporate hover:text-electric"
        >
          Learn More
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
