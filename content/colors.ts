/** Color sets for the prints. `pen` is the pen used on top of `a`. */
export const colorSets = [
  { name: "Queso", ground: "#f2b632", a: "#d9482b", b: "#fff7e6", c: "#1b2a52", pen: "#fff7e6" },
  {
    name: "Salsa Verde",
    ground: "#2e6f62",
    a: "#f3e9d6",
    b: "#1c4a41",
    c: "#e8602c",
    pen: "#141414",
  },
  { name: "Montrose", ground: "#e4574a", a: "#23365e", b: "#f6d3c0", c: "#f2b632", pen: "#ffffff" },
  {
    name: "Candy Paint",
    ground: "#5b3a9e",
    a: "#141414",
    b: "#ff7ab8",
    c: "#c9f24b",
    pen: "#ff7ab8",
  },
  { name: "Game Day", ground: "#a9cbe6", a: "#10284f", b: "#ffffff", c: "#f08a35", pen: "#ffffff" },
];

export type ColorSet = (typeof colorSets)[number];

export function colorStyle({ name: _, ...colors }: ColorSet) {
  return Object.fromEntries(
    Object.entries(colors).map(([part, value]) => [`--${part}`, value]),
  ) as React.CSSProperties;
}
