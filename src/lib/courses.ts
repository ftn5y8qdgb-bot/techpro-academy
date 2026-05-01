export type Course = {
  slug: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  goals: string[];
  audience: string;
};

export const courses: Course[] = [
  {
    slug: "sales",
    title: "Sales",
    description: "Praxisnaher Einstieg in moderne Verkaufsgespraeche und strukturierte Kundengewinnung.",
    duration: "4 Wochen",
    price: "Preis auf Anfrage",
    goals: [
      "Verkaufsgespraeche professionell vorbereiten",
      "Kundenbeduerfnisse klar erkennen",
      "Angebote ueberzeugend praesentieren"
    ],
    audience: "Geeignet fuer Einsteiger, Quereinsteiger und Teams, die ihren Vertriebsprozess verbessern moechten."
  },
  {
    slug: "marketing",
    title: "Marketing",
    description: "Grundlagen fuer klare Positionierung, einfache Kampagnenplanung und bessere Sichtbarkeit.",
    duration: "3 Wochen",
    price: "Preis auf Anfrage",
    goals: [
      "Zielgruppen praezise beschreiben",
      "Marketingbotschaften klar formulieren",
      "Einfache Kampagnen planen und bewerten"
    ],
    audience: "Ideal fuer Selbststaendige, kleine Teams und Mitarbeitende, die Marketing strukturiert einsetzen wollen."
  },
  {
    slug: "kommunikation",
    title: "Kommunikation",
    description: "Training fuer klare Gespraeche, bessere Zusammenarbeit und sicheres Auftreten im Beruf.",
    duration: "2 Wochen",
    price: "Preis auf Anfrage",
    goals: [
      "Gespraeche klar und zielgerichtet fuehren",
      "Feedback konstruktiv geben und annehmen",
      "Sicherer in Meetings und Praesentationen auftreten"
    ],
    audience: "Passend fuer Fachkraefte, Fuehrungskraefte und Teams mit viel Abstimmung im Arbeitsalltag."
  }
];

export const calendlyUrl = "https://calendly.com/dein-link";

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}
