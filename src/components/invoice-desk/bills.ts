/** Sample data. The taqueria, its suppliers and every bill here are made up. */

export type Line = {
  item: string;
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
  slip: { text: string; by: string; english?: string };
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
        item: "Limes",
        unit: "case",
        ordered: 4,
        agreedPrice: 38.5,
        billed: 4,
        billedPrice: 38.5,
        received: 4,
      },
      {
        item: "Cilantro",
        unit: "case",
        ordered: 2,
        agreedPrice: 22,
        billed: 2,
        billedPrice: 22,
        received: 2,
      },
    ],
    slip: {
      text: "Todo bien. 4 cajas de limón, 2 de cilantro.",
      by: "Beto",
      english: "All good. 4 cases of limes, 2 of cilantro.",
    },
    bank: sameBank("4471"),
  },
  {
    id: "corn-tortillas",
    supplier: "Masa Norte Tortillas",
    from: "cuentas@masanorte.example",
    lines: [
      {
        item: "Corn tortillas",
        unit: "case",
        ordered: 12,
        agreedPrice: 18.25,
        billed: 12,
        billedPrice: 18.25,
        received: 12,
      },
    ],
    slip: { text: "12 cases, still warm!", by: "Rosa" },
    bank: sameBank("2086"),
  },
  {
    id: "avocados",
    supplier: "Don Limón Produce",
    from: "billing@donlimon.example",
    lines: [
      {
        item: "Avocados",
        unit: "case",
        ordered: 6,
        agreedPrice: 52,
        billed: 6,
        billedPrice: 52,
        received: 5,
      },
      {
        item: "White onions",
        unit: "bag",
        ordered: 3,
        agreedPrice: 19,
        billed: 3,
        billedPrice: 19,
        received: 3,
      },
    ],
    slip: {
      text: "Aguacate: solo 5 cajas, no 6. 3 bolsas de cebolla, bien.",
      by: "Beto",
      english: "Avocados: only 5 cases, not 6. 3 bags of onions, good.",
    },
    bank: sameBank("4471"),
  },
  {
    id: "foil",
    supplier: "Foil & Napkin Supply",
    from: "ar@foilandnapkin.example",
    lines: [
      {
        item: "Foil sheets",
        unit: "case",
        ordered: 3,
        agreedPrice: 41,
        billed: 3,
        billedPrice: 41,
        received: 3,
      },
      {
        item: "Napkins",
        unit: "case",
        ordered: 4,
        agreedPrice: 27.5,
        billed: 4,
        billedPrice: 27.5,
        received: 4,
      },
    ],
    slip: { text: "3 foil, 4 napkins. All here.", by: "Rosa" },
    bank: sameBank("7730"),
  },
  {
    id: "chiles",
    supplier: "Sal y Fuego Dry Goods",
    from: "invoices@salyfuego.example",
    lines: [
      {
        item: "Ancho chiles",
        unit: "box",
        ordered: 2,
        agreedPrice: 56,
        billed: 2,
        billedPrice: 64,
        received: 2,
      },
      {
        item: "Pinto beans",
        unit: "bag",
        ordered: 4,
        agreedPrice: 31,
        billed: 4,
        billedPrice: 31,
        received: 4,
      },
    ],
    slip: {
      text: "2 cajas de chile ancho, 4 de frijol. Completo.",
      by: "Beto",
      english: "2 boxes of ancho chiles, 4 of beans. Complete.",
    },
    bank: sameBank("5518"),
  },
  {
    id: "flour-tortillas",
    supplier: "Masa Norte Tortillas",
    from: "cuentas@masanorte.example",
    lines: [
      {
        item: "Flour tortillas",
        unit: "case",
        ordered: 8,
        agreedPrice: 21.5,
        billed: 8,
        billedPrice: 21.5,
        received: 8,
      },
    ],
    slip: { text: "8 cases of flour. Good.", by: "Rosa" },
    bank: sameBank("2086"),
  },
  {
    id: "brisket",
    supplier: "Tres Primos Meats",
    from: "office@tresprimos.example",
    lines: [
      {
        item: "Brisket",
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
      text: "Brisket pesó 62.4 lb en nuestra báscula.",
      by: "Rosa",
      english: "Brisket weighed 62.4 lb on our scale.",
    },
    bank: sameBank("3309"),
  },
  {
    id: "drinks",
    supplier: "Barrio Beverage",
    from: "orders@barriobev.example",
    lines: [
      {
        item: "Glass-bottle cola",
        unit: "case",
        ordered: 18,
        agreedPrice: 29,
        billed: 18,
        billedPrice: 29,
        received: 18,
      },
      {
        item: "Mineral water",
        unit: "case",
        ordered: 4,
        agreedPrice: 24,
        billed: 4,
        billedPrice: 24,
        received: 4,
      },
    ],
    slip: { text: "18 cola, 4 water. Extra for the Rockets game tonight!", by: "Beto" },
    bank: sameBank("6142"),
  },
  {
    id: "tomatoes",
    supplier: "Don Limón Produce",
    from: "billing@donlimon-pay.example",
    lines: [
      {
        item: "Roma tomatoes",
        unit: "case",
        ordered: 5,
        agreedPrice: 34,
        billed: 5,
        billedPrice: 34,
        received: 5,
      },
    ],
    slip: {
      text: "5 cajas de tomate. Bien.",
      by: "Beto",
      english: "5 cases of tomatoes. Good.",
    },
    bank: { onFile: "4471", onInvoice: "9025" },
  },
  {
    id: "chicken",
    supplier: "Tres Primos Meats",
    from: "office@tresprimos.example",
    lines: [
      {
        item: "Chicken thighs",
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
      text: "Pollo: 41.2 lb en la báscula.",
      by: "Rosa",
      english: "Chicken: 41.2 lb on the scale.",
    },
    bank: sameBank("3309"),
  },
];
