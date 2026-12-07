"use client";

import { useState } from "react";
import { mapsEmbedUrl, mapsUrl } from "@/content/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

/**
 * Click-to-load Google Maps embed.
 * The iframe is only created after the visitor asks for it, so no Google
 * cookies or requests happen during page load.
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
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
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

  return (
    <div
      className={cn(
        "stripe-pattern relative flex flex-col items-center justify-center gap-4 overflow-hidden border border-line bg-surface p-8 text-center",
        className,
      )}
      style={{ minHeight: height }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(228,36,124,0.10),transparent_60%)]"
      />
      <div className="relative flex flex-col items-center gap-4">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="h-9 w-9 text-accent"
        >
          <path d="M12 21s-7-5.1-7-11a7 7 0 1114 0c0 5.9-7 11-7 11z" />
          <circle cx="12" cy="10" r="2.6" />
        </svg>
        <p className="max-w-xs text-sm leading-relaxed text-muted">
          El mapa se carga solo cuando lo pedís. Así la página va más rápida y no se envían
          cookies a Google sin necesidad.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="button" onClick={() => setLoaded(true)}>
            Cargar mapa
          </Button>
          <a
            href={mapsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-line px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-dust transition-colors duration-200 hover:border-dust hover:bg-surface-2"
          >
            Abrir en Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
