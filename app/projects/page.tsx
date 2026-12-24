import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ProjectGallery } from "@/components/ProjectGallery";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects & Portfolio",
  description:
    "Placeholder portfolio for AIM Solution project categories. Real project information has not been supplied.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Projects & Portfolio"
        description="Placeholder projects are shown until real project information is provided. These entries are not completed AIM Solution case studies."
        image={images.booth}
        primaryHref="/request-a-quote"
        primaryLabel="Request a Quote"
      />
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <p className="mb-8 max-w-3xl text-lg leading-8 text-muted">
            Filter the gallery by ATM Installation, ATM Maintenance, ATM Booth Renovation, Banking
            Site Development, or Cash Handling Machine Installation.
          </p>
          <ProjectGallery />
        </div>
      </section>
      <CtaBand href="/request-a-quote" label="Request a Quote" />
    </>
  );
}
