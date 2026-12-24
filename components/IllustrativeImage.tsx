import Image from "next/image";
import { illustrativeCaption } from "@/lib/images";

export function IllustrativeImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  preload = false,
  caption = true,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  caption?: boolean;
}) {
  return (
    <figure className={`w-full max-w-full ${className}`}>
      <div className="relative min-h-[220px] w-full max-w-full overflow-hidden bg-navy">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover transition duration-500 hover:scale-105"
        />
      </div>
      {caption ? (
        <figcaption className="mt-2 text-xs leading-5 text-muted">{illustrativeCaption}</figcaption>
      ) : null}
    </figure>
  );
}
