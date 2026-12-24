import { ContactDetails } from "@/components/ContactDetails";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Request a Quote",
  description:
    "Request a quote from AIM Solution for ATM maintenance, ATM sales and supply, ATM site renovation, cash handling machines, or other services.",
  path: "/request-a-quote",
});

export default function RequestQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Quote"
        title="Request a Quote"
        description="Tell us the service required, project location, and scope. The form checks the details on this website. No mailbox is connected yet."
        image={images.sales}
      />
      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <div>
            <h2 className="mb-4 text-3xl font-semibold">Quote request form</h2>
            <QuoteForm />
          </div>
          <aside>
            <h2 className="mb-4 text-3xl font-semibold">Contact Information</h2>
            <ContactDetails />
          </aside>
        </div>
      </section>
    </>
  );
}
