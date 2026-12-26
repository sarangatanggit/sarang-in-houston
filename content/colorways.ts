export const colorways = [
  {
    name: "Queso",
    ground: "#f2b632",
    base: "#fff7e6",
    panel: "#d9482b",
    mark: "#fff7e6",
    over: "#1b2a52",
    sole: "#ffffff",
    out: "#d9482b",
    lace: "#ffffff",
    tongue: "#1b2a52",
  },
  {
    name: "Salsa Verde",
    ground: "#2e6f62",
    base: "#f3e9d6",
    panel: "#1c4a41",
    mark: "#f3e9d6",
    over: "#e8602c",
    sole: "#ffffff",
    out: "#141414",
    lace: "#f3e9d6",
    tongue: "#141414",
  },
  {
    name: "Montrose",
    ground: "#e4574a",
    base: "#ffffff",
    panel: "#f6d3c0",
    mark: "#ffffff",
    over: "#141414",
    sole: "#f6d3c0",
    out: "#141414",
    lace: "#ffffff",
    tongue: "#23365e",
  },
  {
    name: "Candy Paint",
    ground: "#5b3a9e",
    base: "#c9f24b",
    panel: "#141414",
    mark: "#ff7ab8",
    over: "#ffffff",
    sole: "#ffffff",
    out: "#c9f24b",
    lace: "#ff7ab8",
    tongue: "#ff7ab8",
  },
  {
    name: "Game Day",
    ground: "#a9cbe6",
    base: "#ffffff",
    panel: "#10284f",
    mark: "#f08a35",
    over: "#c8102e",
    sole: "#ffffff",
    out: "#10284f",
    lace: "#10284f",
    tongue: "#f08a35",
  },
];

export type Colorway = (typeof colorways)[number];

export function colorwayStyle({ name: _, ...colors }: Colorway) {
  return Object.fromEntries(
    Object.entries(colors).map(([part, value]) => [`--${part}`, value]),
  ) as React.CSSProperties;
}
