import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { industries } from "@/content/company";
import { services } from "@/content/services";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Industries We Serve",
  description:
    "AIM Solution supports commercial banks, financial institutions, ATM operators, banking technology companies, corporate organizations, and cash management businesses.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Industries We Serve"
        description="Service support for organisations that operate ATMs, banking sites, or cash handling environments."
        image={images.lobby}
        primaryHref="/contact"
        primaryLabel="Contact Us"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl space-y-6 px-5 py-16 lg:px-8">
          {industries.map((industry, index) => (
            <article
              key={industry.title}
              className={`grid gap-6 rounded-3xl p-8 md:grid-cols-[0.4fr_1fr] ${
                index % 2 === 0 ? "bg-mist" : "bg-navy text-white"
              }`}
            >
              <h2 className="text-2xl font-semibold">{industry.title}</h2>
              <div>
                <p className={`text-lg leading-8 ${index % 2 === 0 ? "text-muted" : "text-white/80"}`}>
                  {industry.description}
                </p>
                <p className={`mt-4 text-sm ${index % 2 === 0 ? "text-muted" : "text-white/65"}`}>
                  Relevant services: {services.map((service) => service.shortTitle).join(", ")}.
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
