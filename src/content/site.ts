/**
 * Central site configuration.
 * Replace the TODO values with the club's real data before going live.
 */

export const site = {
  name: "RC La Vila",
  legalName: "Circuito de Radiocontrol RC La Vila",
  claim: "El circuito de radiocontrol de la Marina Baixa",
  description:
    "Circuito de radiocontrol TT(off-road) en Villajoyosa (Alicante). 5.400 m² de parcela y 1.250 m² de pista para buggy, truggy y short course, con boxes cubiertos y cronometraje LAPMONITOR. Sin iluminación artificial, sin zona de carga de baterías ni compresor de aire. El acceso se gestiona con el club.",
  url: "https://www.rclavila.com",

  /** Update this when the content changes; it drives the sitemap dates. */
  lastUpdated: "2026-11-15",
  // TODO(contenido): sustituir por los datos reales de contacto.
  contact: {
    email: "info@rclavila.com",
    phone: "+34 600 000 000",
    whatsapp: "34600000000",
    instagram: "https://www.instagram.com/rclavila",
    facebook: "https://www.facebook.com/rclavila",
    tiktok: "https://www.tiktok.com/@rclavila",
    youtube: "",
    mapsQuery: "RC La Vila Villajoyosa Alicante",
  },

  // TODO(contenido): dirección exacta y enlace real de Google Maps.
  address: {
    street: "Partida Atalayas, 1",
    postalCode: "03570",
    town: "Villajoyosa",
    province: "Alicante",
    region: "Comunidad Valenciana",
    mapsQuery: "RC La Vila Villajoyosa Alicante",
  },

  hours: [
    { days: "Lunes a viernes", time: "10:00 – 20:00" },
    { days: "Sábados y domingos", time: "09:00 – 21:00" },
  ],

  // TODO(contenido): ajustar el mensaje según el estado real de las obras.
  works: {
    active: true,
    title: "Instalaciones en mejora",
    message:
      "Cerramiento perimetral finalizado. Boxes y podio en proceso de adecuación. El acceso a socios se mantiene abierto durante las obras.",
  },
} as const;

/** Real embeddable map for the track location (longitude/latitude from the Google Maps pin). */
export const mapsEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d322.85825396956795!2d-0.18863109984290002!3d38.52485821506854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses!2ses!4v1794780048269!5m2!1ses!2ses";

/** Coordinates of the track (same pin used by the map embed). */
export const geo = {
  latitude: 38.52485821506854,
  longitude: -0.18863109984290002,
} as const;

export const nav = [
  { href: "/el-circuito", label: "El circuito" },
  { href: "/tarifas", label: "Tarifas" },
  { href: "/calendario", label: "Calendario" },
  { href: "/noticias", label: "Noticias" },
  { href: "/galeria", label: "Galería" },
  { href: "/el-club", label: "El club" },
  { href: "/contacto", label: "Contacto" },
] as const;

export function whatsappUrl(message = "Hola, me gustaría recibir información sobre el circuito.") {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mapsUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.street)}`;
}

export function formattedAddress() {
  const { street, postalCode, town, province } = site.address;
  return `${street}, ${postalCode} ${town} (${province})`;
}
