import { ButtonLink } from "@/components/Buttons";

export function CtaBand({
  title = "Let's Build Better Banking Infrastructure Together.",
  description = "Partner with AIM Solution for professional ATM services, equipment supply, and banking infrastructure solutions.",
  href = "/contact",
  label = "Contact Our Team",
}: {
  title?: string;
  description?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-16 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold md:text-4xl">{title}</h2>
          <p className="mt-4 text-lg leading-8 text-white/75">{description}</p>
        </div>
        <ButtonLink href={href} variant="light">
          {label}
        </ButtonLink>
      </div>
    </section>
  );
}
