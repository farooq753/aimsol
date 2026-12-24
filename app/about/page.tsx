import { ButtonLink } from "@/components/Buttons";
import { CtaBand } from "@/components/CtaBand";
import { IllustrativeImage } from "@/components/IllustrativeImage";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { coreValues, expertiseAreas } from "@/content/company";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About AIM Solution",
  description:
    "Learn how AIM Solution supports banking infrastructure through ATM maintenance, equipment supply, site renovation, and cash handling services.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About AIM Solution"
        description="A corporate service provider for ATM infrastructure, technical maintenance, equipment supply, site renovation, and cash handling equipment."
        image={images.lobby}
        primaryHref="/request-a-quote"
        primaryLabel="Request a Quote"
      />

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-semibold">Company Overview</h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              AIM Solution provides professional services for ATM maintenance, ATM machine sales and
              supply, ATM site renovation and development, and cash handling machines and equipment.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted">
              The company serves banks, financial institutions, ATM operators, and corporate clients
              that need dependable banking infrastructure support.
            </p>
          </Reveal>
          <Reveal>
            <h2 className="text-3xl font-semibold">Who We Are</h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              AIM Solution is organised around practical delivery: technical service for machines,
              supply of equipment, preparation of ATM sites, and cash handling technology.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted">
              This website describes the current service offer. It does not state a founding history,
              certifications, partnerships, or performance statistics, because those facts have not
              been supplied.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-16 md:grid-cols-2 lg:px-8">
          <article className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-semibold">Our Mission</h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              To support modern financial operations with reliable ATM maintenance, equipment supply,
              site renovation, and cash handling solutions delivered with professional care.
            </p>
          </article>
          <article className="rounded-3xl bg-navy p-8 text-white">
            <h2 className="text-3xl font-semibold">Our Vision</h2>
            <p className="mt-4 text-lg leading-8 text-white/80">
              To be recognised as a trusted corporate partner for banking infrastructure, known for
              clear service, careful execution, and long-term client relationships.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <h2 className="text-3xl font-semibold">Our Core Values</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {coreValues.map((value) => (
              <article key={value.title} className="rounded-3xl border border-line p-6">
                <h3 className="text-xl font-semibold">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <h2 className="text-3xl font-semibold">Our Expertise</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {expertiseAreas.map((item) => (
              <article key={item.title} className="rounded-3xl bg-white p-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <ButtonLink href="/expertise" variant="outline">
              View expertise
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8">
          <IllustrativeImage
            src={images.site.src}
            alt={images.site.alt}
            className="[&>div]:aspect-[4/3] [&>div]:rounded-3xl"
          />
          <div>
            <h2 className="text-3xl font-semibold">Our Commitment to Quality</h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              Quality is treated as part of delivery: understand the requirement, inspect the site,
              plan the work, execute the agreed scope, and inspect the result before support
              continues.
            </p>
            <h2 className="mt-10 text-3xl font-semibold">Our Approach to Client Relationships</h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              Client relationships begin with a clear brief. AIM Solution confirms requirements,
              explains the service path, and keeps communication focused on the machine, the site, or
              the cash equipment involved.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
