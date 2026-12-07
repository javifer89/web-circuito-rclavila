/**
 * Track data. TODO(contenido): confirmar medidas y equipamiento real.
 */

export const specs = [
  { label: "Superficie de la parcela", value: "5.400 m²" },
  { label: "Superficie de pista", value: "1.250 m²" },
  { label: "Tipo de firme", value: "Tierra prensada, con posibilidad de regado" },
  { label: "Escalas", value: "1/8, 1/10 y 1/14" },
  { label: "Categorías", value: "Buggy, truggy, short course y e-buggy" },
  { label: "Ancho mínimo de pista", value: "3,5 m" },
  { label: "Voltaje de boxes", value: "220 V en cada mesa" },
  { label: "Cronometraje", value: "AMB / MyLaps" },
];

export const facilities = [
  {
    title: "Boxes cubiertos",
    description:
      "Zona de boxes cubierta con mesa de trabajo y bancada para más de 40 pilotos, en proceso de adecuación final.",
  },
  {
    title: "Podio",
    description:
      "Contenedor marítimo sobre el pit lane que hará las veces de podio, aún en proceso de adecuación (escaleras y barandillas). La zona de mecánicos cubierta llegará en una fase posterior.",
  },
  {
    title: "Pit lane",
    description:
      "Entrada y salida de boxes para no cortar el paso a los coches que ruedan.",
  },
  {
    title: "Limpieza y carburación",
    description:
      "Zona de lavado con agua y mesa de carburación previstas, todavía pendientes de instalar. No dispone de compresor de aire.",
  },
  {
    title: "Iluminación",
    description:
      "Torres de luz sobre pista y boxes para poder entrenar con luz artificial.",
  },
  {
    title: "Acceso y servicios",
    description:
      "Aparcamiento dentro de la parcela y vallado perimetral ya finalizado: el acceso al circuito se gestiona contactando con el club. Los aseos y la cafetería todavía no están disponibles.",
  },
];

export const classes = [
  {
    name: "1/10 eco",
    engine: "Buggy eléctrico",
    note: "La categoría de iniciación sobre tierra. Coches accesibles y carreras ajustadas. Solo eléctrico.",
  },
  {
    name: "1/8 buggy ECO",
    engine: "Buggy eléctrico",
    note: "Cero ruido y menos mantenimiento. Buena opción para entrenar entre semana.",
  },
  {
    name: "1/8 buggy GAS",
    engine: "Buggy nitro",
    note: "La categoría clásica de buggy nitro. Alta participación en pruebas sociales.",
  },
  {
    name: "1/8 truggy ECO",
    engine: "Truggy eléctrico",
    note: "Vía ancha, estable y muy resistente. Ideal para iniciarse en 1/8 eléctrico.",
  },
  {
    name: "1/8 truggy GAS",
    engine: "Truggy nitro",
    note: "Vía ancha, estable y muy resistente. Ideal para iniciarse en 1/8 nitro.",
  },
];
