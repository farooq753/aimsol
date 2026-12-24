import { Banknote, Building2, Cpu, Truck, Wrench } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { processSteps } from "@/content/company";
import { services } from "@/content/services";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Services",
  description:
    "Explore AIM Solution services for ATM maintenance, ATM sales and supply, ATM site renovation, cash handling machines, and Mobile Assembling Unit. Details for Mobile Assembling Unit are forthcoming.",
  path: "/services",
});

const icons = [
  <Wrench key="m" className="h-5 w-5" aria-hidden="true" />,
  <Cpu key="s" className="h-5 w-5" aria-hidden="true" />,
  <Building2 key="r" className="h-5 w-5" aria-hidden="true" />,
  <Banknote key="c" className="h-5 w-5" aria-hidden="true" />,
  <Truck key="u" className="h-5 w-5" aria-hidden="true" />,
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Our Services"
        description="ATM maintenance, machine sales and supply, site renovation, cash handling equipment, and Mobile Assembling Unit. Details for Mobile Assembling Unit are forthcoming."
        image={images.hero}
        primaryHref="/request-a-quote"
        primaryLabel="Request a Quote"
      />
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} icon={icons[index]} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <h2 className="text-3xl font-semibold">How the services work together</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
            A machine may need supply and installation, a site may need renovation before
            commissioning, and cash operations may need counting or sorting equipment alongside ATM
            support. Mobile Assembling Unit is listed as a service page, and its details are
            forthcoming. AIM Solution can discuss the supplied service requirements together or as
            separate scopes.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <article key={step.title} className="rounded-3xl bg-mist p-6">
                <p className="text-sm font-semibold text-corporate">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand href="/request-a-quote" label="Request a Quote" />
    </>
  );
}
