import { Banknote, Building2, Cpu, Truck, Wrench } from "lucide-react";
import { ButtonLink } from "@/components/Buttons";
import { CtaBand } from "@/components/CtaBand";
import { IllustrativeImage } from "@/components/IllustrativeImage";
import { PageHero } from "@/components/PageHero";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { expertiseAreas, industries, processSteps, whyChoose } from "@/content/company";
import { services } from "@/content/services";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "AIM Solution",
  description:
    "Powering banking infrastructure with reliable ATM maintenance, equipment supply, site renovation, and cash handling solutions.",
  path: "/",
});

const icons = [
  <Wrench key="m" className="h-5 w-5" aria-hidden="true" />,
  <Cpu key="s" className="h-5 w-5" aria-hidden="true" />,
  <Building2 key="r" className="h-5 w-5" aria-hidden="true" />,
  <Banknote key="c" className="h-5 w-5" aria-hidden="true" />,
  <Truck key="u" className="h-5 w-5" aria-hidden="true" />,
];

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="AIM Solution"
        title="Powering Banking Infrastructure with Reliable ATM Solutions"
        description="Delivering professional ATM maintenance, equipment supply, site renovation, and advanced cash handling solutions for modern financial institutions."
        image={images.hero}
        primaryHref="/services"
        primaryLabel="Explore Our Services"
        secondaryHref="/contact"
        secondaryLabel="Get in Touch"
      />

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-corporate">
              Company introduction
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Building Reliable Banking Infrastructure
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted">
              AIM Solution works with banks, financial institutions, ATM operators, and corporate
              clients on ATM maintenance, machine sales and supply, ATM site renovation, and cash
              handling equipment.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted">
              The work is organised around a clear brief: understand the requirement, inspect the
              site, plan and execute, then inspect quality and provide support.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="outline">
                About AIM Solution
              </ButtonLink>
            </div>
          </Reveal>
          <IllustrativeImage
            src={images.lobby.src}
            alt={images.lobby.alt}
            className="[&>div]:aspect-[5/4] [&>div]:rounded-3xl"
            sizes="(max-width: 1024px) 100vw, 46vw"
          />
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <Reveal>
            <h2 className="text-3xl font-semibold md:text-4xl">Core services</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
              The service pages cover ATM maintenance, equipment supply, site renovation, cash
              handling machines, and Mobile Assembling Unit. Details for Mobile Assembling Unit are
              forthcoming.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} icon={icons[index]} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <h2 className="text-3xl font-semibold md:text-4xl">Why Choose AIM Solution</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {whyChoose.map((item) => (
              <article key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/75">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">Industries we serve</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
                Services are shaped for organisations that operate ATMs, banking sites, or cash
                environments.
              </p>
            </div>
            <ButtonLink href="/industries" variant="outline">
              View industries
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {industries.map((item) => (
              <article key={item.title} className="rounded-3xl bg-mist p-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">Our expertise</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
                Capability across infrastructure, maintenance, supply, site development, cash
                technology, and project execution.
              </p>
            </div>
            <ButtonLink href="/expertise" variant="outline">
              Explore expertise
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {expertiseAreas.map((item) => (
              <article key={item.title} className="rounded-3xl bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <h2 className="text-3xl font-semibold md:text-4xl">Projects and portfolio</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
            Real project information has not been supplied. The gallery below uses clearly labelled
            placeholders for the categories AIM Solution will present once project details are
            available.
          </p>
          <div className="mt-8">
            <ProjectGallery />
          </div>
          <div className="mt-8">
            <ButtonLink href="/projects" variant="outline">
              View all placeholders
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <h2 className="text-3xl font-semibold md:text-4xl">Work process</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <article key={step.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-semibold text-electric">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/75">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
