"use client";

import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import mediumZoom from "medium-zoom";

type NormasLightboxProps = {
  src: StaticImageData;
  alt: string;
};

/**
 * Portrait document shown as a thumbnail at its natural aspect ratio (the whole
 * image, no cropping). Clicking it opens medium-zoom at full size.
 */
export function NormasLightbox({ src, alt }: NormasLightboxProps) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    const zoom = mediumZoom(image, {
      background: "rgba(0, 0, 0, 0.85)",
      margin: 24,
      scrollOffset: 0,
    });

    return () => {
      zoom.detach();
    };
  }, []);

  return (
    <figure className="mx-auto mt-10 max-w-sm">
      <Image
        ref={imageRef}
        src={src}
        alt={alt}
        placeholder="blur"
        sizes="(min-width: 640px) 384px, 100vw"
        className="h-auto w-full cursor-zoom-in rounded-md border border-line object-contain transition-transform duration-300 hover:scale-[1.02]"
      />
      <figcaption className="mt-3 text-center text-[11px] uppercase tracking-[0.14em] text-muted">
        Toca la imagen para ampliarla
      </figcaption>
    </figure>
  );
}
