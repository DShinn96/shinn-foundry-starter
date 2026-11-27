import Image from "next/image";
import type { SiteImageRef } from "@/site.config";

type Props = {
  image: SiteImageRef;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** next/image wrapper that requires alt text from the config, so no image ships without it. */
export function SiteImage({ image, className = "", sizes = "(min-width: 1024px) 50vw, 100vw", priority }: Props) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      className={`h-auto w-full object-cover ${className}`}
    />
  );
}
