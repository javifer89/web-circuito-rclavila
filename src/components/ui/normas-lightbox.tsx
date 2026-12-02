"use client";

import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import mediumZoom from "medium-zoom";

type NormasLightboxProps = {
  src: StaticImageData;
  alt: string;
  title: string;
  description: string;
};

/**
 * Thumbnail image that expands to full size as a lightbox when clicked.
 * medium-zoom attaches to the underlying <img>, so the overlay text must be
 * pointer-events-none to let clicks reach the image.
 */
export function NormasLightbox({
  src,
  alt,
  title,
  description,
}: NormasLightboxProps) {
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
    <div className="relative overflow-hidden rounded-t-md">
      <Image
        ref={imageRef}
        src={src}
        alt={alt}
        placeholder="blur"
        sizes="(min-width: 1024px) 800px, 100vw"
        className="h-64 w-full cursor-zoom-in object-cover object-center transition-transform duration-300 hover:scale-105"
      />
      {/* pointer-events-none so the click passes through to the image for the lightbox */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-start justify-end gap-2 bg-gradient-to-t from-black/60 to-transparent p-6">
        <h2 className="display-md text-2xl font-bold text-dust">{title}</h2>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
      </div>
    </div>
  );
}
