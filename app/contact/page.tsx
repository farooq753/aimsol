import { ContactForm } from "@/components/ContactForm";
import { ContactDetails, MapPlaceholder } from "@/components/ContactDetails";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact AIM Solution. Business email, phone number, office address, map location, and social profiles remain placeholders until confirmed details are supplied.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Us"
        description="Use the form to share a requirement. Confirmed email, phone, address, map, and social details will be added when they are supplied."
        image={images.hero}
        primaryHref="/request-a-quote"
        primaryLabel="Request a Quote"
      />
      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold">Contact Information</h2>
              <p className="mt-3 text-muted">
                The details below are labeled placeholders. No email address, telephone number, or
                office location has been invented.
              </p>
            </div>
            <ContactDetails />
            <MapPlaceholder />
          </div>
          <div>
            <h2 className="mb-4 text-3xl font-semibold">Contact Form</h2>
            <ContactForm />
          </div>
        </div>
      </section>
      <CtaBand href="/request-a-quote" label="Request a Quote" />
    </>
  );
}
