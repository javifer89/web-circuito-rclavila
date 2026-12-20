"use client";

import { mapsEmbedUrl } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Automatic Google Maps embed.
 * The iframe loads directly with the track's coordinates, no click-to-load.
 * An "Open in Google Maps" link is provided from the page using the track's coordinates.
 */
export function MapEmbed({
  title,
  height = 400,
  className,
}: {
  title: string;
  height?: number;
  className?: string;
}) {
  return (
    <iframe
      width="100%"
      height={height}
      style={{ border: "none" }}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
      src={mapsEmbedUrl}
      title={title}
      className={cn("block w-full", className)}
    />
  );
}