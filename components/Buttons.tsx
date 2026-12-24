import Link from "next/link";

const variants = {
  primary:
    "bg-corporate text-white hover:bg-electric hover:text-navy",
  secondary:
    "border border-white/40 bg-white/10 text-white hover:border-electric hover:bg-white hover:text-navy",
  outline:
    "border border-corporate bg-white text-corporate hover:bg-corporate hover:text-white",
  light:
    "bg-white text-navy hover:bg-electric",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold tracking-wide transition ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
