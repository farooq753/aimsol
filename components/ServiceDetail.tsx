import { ButtonLink } from "@/components/Buttons";
import { CtaBand } from "@/components/CtaBand";
import { IllustrativeImage } from "@/components/IllustrativeImage";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { services, type ServiceItem } from "@/content/services";

export function ServiceDetail({ service }: { service: ServiceItem }) {
  const related = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow="Services"
        title={service.title}
        description={service.hero}
        image={service.image}
        primaryHref="/request-a-quote"
        primaryLabel="Request a Quote"
        secondaryHref="/services"
        secondaryLabel="All Services"
      />
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8">
          <Reveal>
            {service.forthcoming ? (
              <p className="mb-4 inline-flex rounded-full bg-mist px-4 py-2 text-sm font-semibold text-corporate">
                Forthcoming details
              </p>
            ) : null}
            <h2 className="text-3xl font-semibold">
              {service.forthcoming ? "Placeholder explanation" : "Service overview"}
            </h2>
            {service.intro.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-8 text-muted">
                {paragraph}
              </p>
            ))}
          </Reveal>
          <IllustrativeImage
            src={service.image.src}
            alt={service.image.alt}
            className="[&>div]:aspect-[4/3] [&>div]:rounded-3xl"
          />
        </div>
      </section>
      {service.forthcoming ? null : (
        <>
          <section className="bg-mist">
            <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
              <h2 className="text-3xl font-semibold">Capabilities</h2>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {service.capabilities.map((item) => (
                  <article key={item.title} className="rounded-3xl bg-white p-6 shadow-sm">
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <section className="bg-navy text-white">
            <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
              <h2 className="text-3xl font-semibold">Benefits</h2>
              <ul className="mt-8 grid gap-4 md:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="rounded-3xl border border-white/10 bg-white/5 p-5 text-white/85">
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <h2 className="text-3xl font-semibold">Related services</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {related.map((item) => (
              <article key={item.slug} className="rounded-3xl border border-line p-6">
                <h3 className="text-xl font-semibold">{item.shortTitle}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.summary}</p>
                <div className="mt-5">
                  <ButtonLink href={item.href} variant="outline">
                    Learn More
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="Request a quote for this service"
        description="Share the service required, project location, and scope. The form will confirm the details on this website."
        href="/request-a-quote"
        label="Request a Quote"
      />
    </>
  );
}
