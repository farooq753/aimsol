import { ButtonLink } from "@/components/Buttons";
import { IllustrativeImage } from "@/components/IllustrativeImage";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-24">
        <div>
          {eyebrow ? (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">{description}</p>
          {(primaryHref && primaryLabel) || (secondaryHref && secondaryLabel) ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {primaryHref && primaryLabel ? (
                <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
              ) : null}
              {secondaryHref && secondaryLabel ? (
                <ButtonLink href={secondaryHref} variant="secondary">
                  {secondaryLabel}
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </div>
        <IllustrativeImage
          src={image.src}
          alt={image.alt}
          preload
          sizes="(max-width: 1024px) 100vw, 46vw"
          className="[&>div]:aspect-[16/11] [&>div]:rounded-3xl [&>div]:shadow-2xl [&_figcaption]:text-white/60"
        />
      </div>
    </section>
  );
}
