import type { StaticImageData } from "next/image";
import vistaAerea from "@/assets/vista aerea circuito.jpeg";
import fotoSocios from "@/assets/foto sudaderas nuevas.jpeg";
import logo from "@/assets/logo-rclavila.png";

/**
 * Real, local assets used as Open Graph / Twitter preview images.
 * Using the imported image `src` keeps the preview on the same origin so it
 * resolves against `metadataBase` and never points to a 404 route.
 */
type OgImage = { url: string; width: number; height: number; alt: string };

function toOg(image: StaticImageData, alt: string): OgImage {
  return { url: image.src, width: image.width, height: image.height, alt };
}

export const ogImages = {
  home: toOg(vistaAerea, "Circuito de radiocontrol RC La Vila en Villajoyosa"),
  circuito: toOg(vistaAerea, "Vista aérea del circuito RC La Vila"),
  club: toOg(fotoSocios, "Socios del RC La Vila con sus coches"),
  galeria: toOg(vistaAerea, "Galería del circuito RC La Vila"),
  tarifas: toOg(vistaAerea, "Cuotas y tarifas del RC La Vila"),
  calendario: toOg(fotoSocios, "Calendario de eventos del RC La Vila"),
  noticias: toOg(fotoSocios, "Noticias del RC La Vila"),
  contacto: toOg(vistaAerea, "Contacto del circuito RC La Vila"),
  socios: toOg(fotoSocios, "Hazte socio del RC La Vila"),
  logo: toOg(logo, "RC La Vila"),
} as const;
