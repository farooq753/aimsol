"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

const labels: Record<string, string> = {
  about: "About Us",
  services: "Services",
  "atm-maintenance": "ATM Maintenance",
  "atm-sales-supply": "ATM Sales & Supply",
  "atm-site-renovation": "ATM Site Renovation",
  "cash-handling-machines": "Cash Handling Machines",
  "mobile-assembling-unit": "Mobile Assembling Unit",
  industries: "Industries",
  projects: "Projects",
  expertise: "Our Expertise",
  contact: "Contact Us",
  "request-a-quote": "Request a Quote",
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);
  if (!isClient || !pathname || pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);
  const crumbs = segments.map((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    const label =
      labels[segment] ??
      segment
        .replace(/^placeholder-/, "Placeholder: ")
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
    return { href, label };
  });

  return (
    <nav aria-label="Breadcrumb" className="border-b border-line bg-mist" suppressHydrationWarning>
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-5 py-3 text-sm text-muted lg:px-8">
        <li>
          <Link href="/" className="hover:text-corporate">
            Home
          </Link>
        </li>
        {crumbs.map((crumb, index) => (
          <li key={crumb.href} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {index === crumbs.length - 1 ? (
              <span className="font-semibold text-ink">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className="hover:text-corporate">
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
