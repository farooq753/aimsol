import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Buttons";
import { CtaBand } from "@/components/CtaBand";
import { IllustrativeImage } from "@/components/IllustrativeImage";
import { PageHero } from "@/components/PageHero";
import { getProject, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return pageMetadata({
      title: "Project not found",
      description: "The requested project page could not be found.",
      path: `/projects/${slug}`,
      noIndex: true,
    });
  }

  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    noIndex: true,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
        image={project.image}
        primaryHref="/request-a-quote"
        primaryLabel="Request a Quote"
        secondaryHref="/projects"
        secondaryLabel="Back to projects"
      />
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-semibold">Placeholder overview</h2>
            <p className="mt-4 text-lg leading-8 text-muted">{project.overview}</p>
            <ul className="mt-6 space-y-3">
              {project.scope.map((item) => (
                <li key={item} className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <IllustrativeImage
            src={project.image.src}
            alt={project.image.alt}
            className="[&>div]:aspect-[4/3] [&>div]:rounded-3xl"
          />
        </div>
      </section>
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <h2 className="text-3xl font-semibold">Related placeholders</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <article key={item.slug} className="rounded-3xl bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-corporate">
                  {item.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                <div className="mt-5">
                  <ButtonLink href={`/projects/${item.slug}`} variant="outline">
                    View placeholder
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand href="/request-a-quote" label="Request a Quote" />
    </>
  );
}
