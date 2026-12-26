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
  /** Days from ordering to delivery. */
  lead: number;
  /** Days it stays good after delivery. */
  keeps: number;
  /** Used in each of the last four weeks, oldest first. */
  used: number[];
  /** Which of those weeks had a one-time party, if any. */
  party?: number;
  onHand: number;
  /** Extra that customers already ordered, and the day they need it. */
  booked?: { day: number; amount: number };
  /** What the kitchen wrote down. Always in Spanish, like the kitchen. */
  note?: { by: string; text: Words };
  /** How much more this sells on a Rockets night, as a share. */
  gameLift: number;
};

/** The sample "today" is Monday, January 4, 2027. Day 0 is today. */
export const TODAY = { year: 2027, month: 0, date: 4 };
export const GAME_DAY = 4;
export const RAIN_DAYS = [5, 6];
export const RAIN_LIFT = -0.3;

/** How a normal week splits across Monday to Sunday. */
export const WEEK = [0.1, 0.1, 0.12, 0.13, 0.2, 0.22, 0.13];

export const ITEMS: Item[] = [
  {
    id: "avocados",
    name: { en: "Avocados", es: "Aguacates", vi: "Bơ" },
    unit: "case",
    price: 52,
    step: 1,
    lead: 1,
    keeps: 5,
    used: [6, 7, 6, 7],
    onHand: 2,
    booked: { day: 5, amount: 1 },
    note: {
      by: "Beto",
      text: {
        en: "Saturday party: 1 extra case.",
        es: "Fiesta del sábado: 1 caja más.",
        vi: "Tiệc thứ Bảy: thêm 1 thùng.",
      },
    },
    gameLift: 0.5,
  },
  {
    id: "tortillas",
    name: { en: "Corn tortillas", es: "Tortillas de maíz", vi: "Bánh tortilla bắp" },
    unit: "case",
    price: 18.25,
    step: 1,
    lead: 1,
    keeps: 7,
    used: [12, 12, 20, 12],
    party: 2,
    onHand: 5,
    note: {
      by: "Rosa",
      text: {
        en: "The 20 cases were for the wedding.",
        es: "Las 20 cajas fueron por la boda.",
        vi: "20 thùng đó là cho đám cưới.",
      },
    },
    gameLift: 0.3,
  },
  {
    id: "brisket",
    name: { en: "Brisket", es: "Brisket", vi: "Ức bò" },
    unit: "lb",
    price: 5.85,
    step: 5,
    lead: 2,
    keeps: 5,
    used: [60, 64, 58, 62],
    onHand: 15,
    booked: { day: 4, amount: 20 },
    note: {
      by: "Rosa",
      text: {
        en: "Quinceañera on Friday: 20 lb more.",
        es: "Quinceañera el viernes: 20 lb más.",
        vi: "Tiệc quinceañera thứ Sáu: thêm 20 lb.",
      },
    },
    gameLift: 0.3,
  },
  {
    id: "limes",
    name: { en: "Limes", es: "Limones", vi: "Chanh" },
    unit: "case",
    price: 38.5,
    step: 1,
    lead: 2,
    keeps: 10,
    used: [4, 4, 5, 4],
    onHand: 1,
    gameLift: 0.4,
  },
  {
    id: "cola",
    name: { en: "Glass-bottle cola", es: "Refresco de cola en vidrio", vi: "Cola chai thủy tinh" },
    unit: "case",
    price: 29,
    step: 1,
    lead: 3,
    keeps: 60,
    used: [16, 18, 17, 19],
    onHand: 12,
    gameLift: 0.6,
  },
];
