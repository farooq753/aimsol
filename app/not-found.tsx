import { ButtonLink } from "@/components/Buttons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Page not found",
  description: "The requested AIM Solution page could not be found.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-corporate">404</p>
        <h1 className="mt-4 text-4xl font-semibold">Page not found</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          The page you requested is not available. Use the links below to continue through the AIM
          Solution website.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/services" variant="outline">
            Services
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact Us
          </ButtonLink>
          <ButtonLink href="/request-a-quote" variant="outline">
            Request a Quote
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
