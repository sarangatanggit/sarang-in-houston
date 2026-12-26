/** Sample data. The taqueria, its suppliers and every bill here are made up. */

import type { Lang } from "../lang.ts";

export type Words = Record<Lang, string>;

export type Line = {
  item: Words;
  unit: string;
  /** What the order sheet says. */
  ordered: number;
  agreedPrice: number;
  /** What the supplier's invoice says. */
  billed: number;
  billedPrice: number;
  /** What the kitchen's delivery slip says. */
  received: number;
  /** Sold by weight, so the exact amount is only known at delivery. */
  weighed?: boolean;
};

export type Bill = {
  id: string;
  supplier: string;
  from: string;
  lines: Line[];
  /** Written by the kitchen in `lang`, and read by the agent into every language. */
  slip: { by: string; lang: Lang; text: Words };
  bank: { onFile: string; onInvoice: string };
};

const sameBank = (last4: string) => ({ onFile: last4, onInvoice: last4 });

export const BILLS: Bill[] = [
  {
    id: "limes",
    supplier: "Don Limón Produce",
    from: "billing@donlimon.example",
    lines: [
      {
        item: { en: "Limes", es: "Limones", vi: "Chanh" },
        unit: "case",
        ordered: 4,
        agreedPrice: 38.5,
        billed: 4,
        billedPrice: 38.5,
        received: 4,
      },
      {
        item: { en: "Cilantro", es: "Cilantro", vi: "Ngò rí" },
        unit: "case",
        ordered: 2,
        agreedPrice: 22,
        billed: 2,
        billedPrice: 22,
        received: 2,
      },
    ],
    slip: { by: "Beto", lang: "es", text: { en: "All good.", es: "Todo bien.", vi: "Đủ hết." } },
    bank: sameBank("4471"),
  },
  {
    id: "corn-tortillas",
    supplier: "Masa Norte Tortillas",
    from: "cuentas@masanorte.example",
    lines: [
      {
        item: { en: "Corn tortillas", es: "Tortillas de maíz", vi: "Bánh tortilla bắp" },
        unit: "case",
        ordered: 12,
        agreedPrice: 18.25,
        billed: 12,
        billedPrice: 18.25,
        received: 12,
      },
    ],
    slip: {
      by: "Rosa",
      lang: "en",
      text: {
        en: "12 cases, still warm!",
        es: "12 cajas, ¡todavía calientes!",
        vi: "12 thùng, còn nóng!",
      },
    },
    bank: sameBank("2086"),
  },
  {
    id: "avocados",
    supplier: "Don Limón Produce",
    from: "billing@donlimon.example",
    lines: [
      {
        item: { en: "Avocados", es: "Aguacates", vi: "Bơ" },
        unit: "case",
        ordered: 6,
        agreedPrice: 52,
        billed: 6,
        billedPrice: 52,
        received: 5,
      },
      {
        item: { en: "White onions", es: "Cebolla blanca", vi: "Hành tây trắng" },
        unit: "bag",
        ordered: 3,
        agreedPrice: 19,
        billed: 3,
        billedPrice: 19,
        received: 3,
      },
    ],
    slip: {
      by: "Beto",
      lang: "es",
      text: {
        en: "Avocados: only 5 cases, not 6.",
        es: "Aguacate: solo 5 cajas, no 6.",
        vi: "Bơ: chỉ có 5 thùng, không phải 6.",
      },
    },
    bank: sameBank("4471"),
  },
  {
    id: "foil",
    supplier: "Foil & Napkin Supply",
    from: "ar@foilandnapkin.example",
    lines: [
      {
        item: { en: "Foil sheets", es: "Papel aluminio", vi: "Giấy bạc" },
        unit: "case",
        ordered: 3,
        agreedPrice: 41,
        billed: 3,
        billedPrice: 41,
        received: 3,
      },
      {
        item: { en: "Napkins", es: "Servilletas", vi: "Khăn giấy" },
        unit: "case",
        ordered: 4,
        agreedPrice: 27.5,
        billed: 4,
        billedPrice: 27.5,
        received: 4,
      },
    ],
    slip: { by: "Rosa", lang: "en", text: { en: "All here.", es: "Llegó todo.", vi: "Đủ hết." } },
    bank: sameBank("7730"),
  },
  {
    id: "chiles",
    supplier: "Sal y Fuego Dry Goods",
    from: "invoices@salyfuego.example",
    lines: [
      {
        item: { en: "Ancho chiles", es: "Chile ancho", vi: "Ớt ancho" },
        unit: "box",
        ordered: 2,
        agreedPrice: 56,
        billed: 2,
        billedPrice: 64,
        received: 2,
      },
      {
        item: { en: "Pinto beans", es: "Frijol pinto", vi: "Đậu pinto" },
        unit: "bag",
        ordered: 4,
        agreedPrice: 31,
        billed: 4,
        billedPrice: 31,
        received: 4,
      },
    ],
    slip: { by: "Beto", lang: "es", text: { en: "Complete.", es: "Completo.", vi: "Đủ hàng." } },
    bank: sameBank("5518"),
  },
  {
    id: "flour-tortillas",
    supplier: "Masa Norte Tortillas",
    from: "cuentas@masanorte.example",
    lines: [
      {
        item: { en: "Flour tortillas", es: "Tortillas de harina", vi: "Bánh tortilla bột mì" },
        unit: "case",
        ordered: 8,
        agreedPrice: 21.5,
        billed: 8,
        billedPrice: 21.5,
        received: 8,
      },
    ],
    slip: {
      by: "Rosa",
      lang: "en",
      text: { en: "8 cases. Good.", es: "8 cajas. Bien.", vi: "8 thùng. Tốt." },
    },
    bank: sameBank("2086"),
  },
  {
    id: "brisket",
    supplier: "Tres Primos Meats",
    from: "office@tresprimos.example",
    lines: [
      {
        item: { en: "Brisket", es: "Brisket", vi: "Ức bò" },
        unit: "lb",
        ordered: 60,
        agreedPrice: 5.85,
        billed: 62.4,
        billedPrice: 5.85,
        received: 62.4,
        weighed: true,
      },
    ],
    slip: {
      by: "Rosa",
      lang: "es",
      text: {
        en: "Our scale: 62.4 lb.",
        es: "Nuestra báscula: 62.4 lb.",
        vi: "Cân của tiệm: 62.4 lb.",
      },
    },
    bank: sameBank("3309"),
  },
  {
    id: "drinks",
    supplier: "Barrio Beverage",
    from: "orders@barriobev.example",
    lines: [
      {
        item: {
          en: "Glass-bottle cola",
          es: "Refresco de cola en vidrio",
          vi: "Cola chai thủy tinh",
        },
        unit: "case",
        ordered: 18,
        agreedPrice: 29,
        billed: 18,
        billedPrice: 29,
        received: 18,
      },
      {
        item: { en: "Mineral water", es: "Agua mineral", vi: "Nước khoáng" },
        unit: "case",
        ordered: 4,
        agreedPrice: 24,
        billed: 4,
        billedPrice: 24,
        received: 4,
      },
    ],
    slip: {
      by: "Beto",
      lang: "en",
      text: {
        en: "Extra for the Rockets game!",
        es: "¡Extra por el juego de los Rockets!",
        vi: "Đặt thêm cho trận Rockets!",
      },
    },
    bank: sameBank("6142"),
  },
  {
    id: "tomatoes",
    supplier: "Don Limón Produce",
    from: "billing@donlimon-pay.example",
    lines: [
      {
        item: { en: "Roma tomatoes", es: "Tomate roma", vi: "Cà chua roma" },
        unit: "case",
        ordered: 5,
        agreedPrice: 34,
        billed: 5,
        billedPrice: 34,
        received: 5,
      },
    ],
    slip: {
      by: "Beto",
      lang: "es",
      text: { en: "5 cases. Good.", es: "5 cajas. Bien.", vi: "5 thùng. Tốt." },
    },
    bank: { onFile: "4471", onInvoice: "9025" },
  },
  {
    id: "chicken",
    supplier: "Tres Primos Meats",
    from: "office@tresprimos.example",
    lines: [
      {
        item: { en: "Chicken thighs", es: "Muslos de pollo", vi: "Đùi gà" },
        unit: "lb",
        ordered: 40,
        agreedPrice: 2.95,
        billed: 41.2,
        billedPrice: 2.95,
        received: 41.2,
        weighed: true,
      },
    ],
    slip: {
      by: "Rosa",
      lang: "es",
      text: {
        en: "Our scale: 41.2 lb.",
        es: "Nuestra báscula: 41.2 lb.",
        vi: "Cân của tiệm: 41.2 lb.",
      },
    },
    bank: sameBank("3309"),
  },
];
