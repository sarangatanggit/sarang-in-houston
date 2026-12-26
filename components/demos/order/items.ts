import type { Lang } from "../lang.ts";

type Words = Record<Lang, string>;

/** Sample data. The taqueria, its sales and the week that follows are made up. */
export type Item = {
  id: string;
  name: Words;
  unit: string;
  price: number;
  /** Suppliers sell in steps, such as 5 lb of brisket at a time. */
  step: number;
  /** Used in each of the last four weeks, oldest first. */
  used: number[];
  /** Which of those weeks had a one-time party, if any. */
  party?: number;
  onHand: number;
  /** Extra that customers already ordered for next week. */
  booked: number;
  /** What the kitchen wrote down. Always in Spanish, like the kitchen. */
  note?: { by: string; text: Words };
  /** How much more this sells on a Rockets night, as a share. */
  gameLift: number;
  /** What the sample week really uses, by event. */
  actual: Record<Event, number>;
};

export const EVENTS = ["game", "rain", "none"] as const;
export type Event = (typeof EVENTS)[number];

export const RAIN_LIFT = -0.1;

export const ITEMS: Item[] = [
  {
    id: "avocados",
    name: { en: "Avocados", es: "Aguacates", vi: "Bơ" },
    unit: "case",
    price: 52,
    step: 1,
    used: [6, 7, 6, 7],
    onHand: 2,
    booked: 1,
    note: {
      by: "Beto",
      text: {
        en: "Saturday party: 1 extra case.",
        es: "Fiesta del sábado: 1 caja más.",
        vi: "Tiệc thứ Bảy: thêm 1 thùng.",
      },
    },
    gameLift: 0.15,
    actual: { game: 9, rain: 7, none: 8 },
  },
  {
    id: "tortillas",
    name: { en: "Corn tortillas", es: "Tortillas de maíz", vi: "Bánh tortilla bắp" },
    unit: "case",
    price: 18.25,
    step: 1,
    used: [12, 12, 20, 12],
    party: 2,
    onHand: 2,
    booked: 0,
    note: {
      by: "Rosa",
      text: {
        en: "The 20 cases were for the wedding.",
        es: "Las 20 cajas fueron por la boda.",
        vi: "20 thùng đó là cho đám cưới.",
      },
    },
    gameLift: 0.1,
    actual: { game: 13, rain: 11, none: 12 },
  },
  {
    id: "brisket",
    name: { en: "Brisket", es: "Brisket", vi: "Ức bò" },
    unit: "lb",
    price: 5.85,
    step: 5,
    used: [60, 64, 58, 62],
    onHand: 10,
    booked: 20,
    note: {
      by: "Rosa",
      text: {
        en: "Quinceañera on Friday: 20 lb more.",
        es: "Quinceañera el viernes: 20 lb más.",
        vi: "Tiệc quinceañera thứ Sáu: thêm 20 lb.",
      },
    },
    gameLift: 0.1,
    actual: { game: 86, rain: 75, none: 80 },
  },
  {
    id: "limes",
    name: { en: "Limes", es: "Limones", vi: "Chanh" },
    unit: "case",
    price: 38.5,
    step: 1,
    used: [4, 4, 5, 4],
    onHand: 1,
    booked: 0,
    gameLift: 0.1,
    actual: { game: 5, rain: 4, none: 4 },
  },
  {
    id: "cola",
    name: { en: "Glass-bottle cola", es: "Refresco de cola en vidrio", vi: "Cola chai thủy tinh" },
    unit: "case",
    price: 29,
    step: 1,
    used: [16, 18, 17, 19],
    onHand: 6,
    booked: 0,
    gameLift: 0.25,
    actual: { game: 22, rain: 15, none: 17 },
  },
];
