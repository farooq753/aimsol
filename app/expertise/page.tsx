import { CtaBand } from "@/components/CtaBand";
import { IllustrativeImage } from "@/components/IllustrativeImage";
import { PageHero } from "@/components/PageHero";
import { expertiseAreas } from "@/content/company";
import { services } from "@/content/services";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Expertise",
  description:
    "AIM Solution expertise across ATM infrastructure, technical maintenance, equipment supply, site development, cash handling technology, and project execution.",
  path: "/expertise",
});

const gallery = [images.hero, images.maintenance, images.sales, images.renovation, images.cash, images.site];

export default function ExpertisePage() {
  return (
    <>
      <PageHero
        eyebrow="Expertise"
        title="Our Expertise"
        description="Capability across the ATM and cash infrastructure services AIM Solution provides."
        image={images.maintenance}
        primaryHref="/services"
        primaryLabel="View services"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl space-y-10 px-5 py-16 lg:px-8">
          {expertiseAreas.map((area, index) => (
            <article
              key={area.title}
              className="grid min-w-0 grid-cols-1 items-center gap-8 rounded-3xl border border-line p-6 lg:grid-cols-2 lg:p-8"
            >
              <div className={`min-w-0 max-w-full ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <h2 className="text-3xl font-semibold break-words">{area.title}</h2>
                <p className="mt-4 text-lg leading-8 text-muted">{area.description}</p>
                <p className="related-services mt-4 text-sm leading-7 text-muted">
                  Related services: {services.map((service) => service.shortTitle).join(", ")}.
                </p>
              </div>
              <IllustrativeImage
                src={gallery[index].src}
                alt={gallery[index].alt}
                className="min-w-0 max-w-full [&>div]:aspect-[16/10] [&>div]:rounded-3xl"
              />
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
