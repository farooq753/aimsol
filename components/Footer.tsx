import Link from "next/link";
import { Suspense } from "react";
import { Share2 } from "lucide-react";
import { CopyrightYear } from "@/components/CopyrightYear";
import { services } from "@/content/services";
import { footerQuickLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-display text-2xl font-semibold">AIM Solution</p>
          <p className="mt-4 text-sm leading-7 text-white/75">{site.description}</p>
          <p className="mt-4 text-xs leading-6 text-white/55">
            Photography on this website is illustrative and is not presented as completed AIM Solution
            projects or company premises.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-electric">Quick links</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {footerQuickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/80 hover:text-electric">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-electric">Services</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.href}>
                <Link href={service.href} className="text-white/80 hover:text-electric">
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-electric">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>{site.contact.emailLabel}</li>
            <li>{site.contact.phoneLabel}</li>
            <li>{site.contact.addressLabel}</li>
          </ul>
          <div className="mt-5 flex items-center gap-3 text-white/70">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15">
              <Share2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="text-sm">{site.contact.socialLabel}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-sm text-white/60 lg:px-8">
          ©{" "}
          <Suspense fallback="2026">
            <CopyrightYear />
          </Suspense>{" "}
          AIM Solution. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
