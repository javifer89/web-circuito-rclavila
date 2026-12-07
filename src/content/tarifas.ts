/**
 * Pricing confirmed with the club: 10 € per day, 60 € per semester, 120 € per year.
 */

export const plans = [
  {
    name: "Pago por día",
    price: "10 €",
    period: "al día",
    highlight: false,
    description:
      "Acceso de un día a la pista y boxes para visitantes, previo contacto con el club.",
    features: [
      "Acceso a pista y boxes durante el horario de apertura",
      "Sin alta ni permanencia como socio",
      "Ideal para probar el circuito",
      "Requiere contactar con el club antes de venir",
    ],
  },
  {
    name: "Socio semestral",
    price: "60 €",
    period: "al semestre",
    highlight: false,
    description: "Seis meses de acceso libre a la pista con llave propia.",
    features: [
      "Acceso con llave propia durante seis meses",
      "Entrenamiento libre sin reserva",
      "Participación en las pruebas sociales del club",
    ],
  },
  {
    name: "Socio anual",
    price: "120 €",
    period: "al año",
    highlight: true,
    description: "Doce meses de acceso libre con llave propia, la opción más económica.",
    features: [
      "Acceso con llave propia todo el año",
      "Entrenamiento libre sin reserva",
      "Participación en las pruebas sociales del club",
      "Mejor precio por mes",
    ],
  },
] as const;

export const included = [
  "Uso de pista y boxes durante todo el horario",
  "Cronometraje en las pruebas organizadas",
  "Acceso al calendario de eventos del club",
];

export const notIncluded = [
  "Coche, emisora, baterías o combustible",
  "Transpondedor personal (se puede alquilar en pista)",
  "Seguro de responsabilidad civil deportiva",
  "Licencia federativa anual",
  "Compresor de aire y zona de carga de baterías",
];
