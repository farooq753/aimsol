import { Mail, MapPin, Phone, Share2 } from "lucide-react";
import { site } from "@/lib/site";

const items = [
  { icon: Mail, label: "Business email", value: site.contact.emailLabel },
  { icon: Phone, label: "Phone number", value: site.contact.phoneLabel },
  { icon: MapPin, label: "Office address", value: site.contact.addressLabel },
  { icon: Share2, label: "Social media", value: site.contact.socialLabel },
];

export function ContactDetails() {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.label} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist text-corporate">
            <item.icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">{item.label}</p>
            <p className="text-sm text-muted">{item.value}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function MapPlaceholder() {
  return (
    <div
      className="flex min-h-64 items-center justify-center rounded-3xl border border-dashed border-corporate/40 bg-mist p-8 text-center"
      role="img"
      aria-label={site.contact.mapLabel}
    >
      <div>
        <MapPin className="mx-auto h-8 w-8 text-corporate" aria-hidden="true" />
        <p className="mt-3 font-semibold text-ink">Google Maps</p>
        <p className="mt-2 text-sm text-muted">{site.contact.mapLabel}</p>
        <p className="mt-2 text-xs text-muted">
          A live map will be added when a confirmed office location is supplied.
        </p>
      </div>
    </div>
  );
}
