// Lays out a word the way Houston's 1920s street signs were set into curbs:
// small square tiles, blue on white, inside a blue border.

const GLYPHS: Record<string, string> = {
  " ": "000 000 000 000 000 000 000",
  "1": "00100 01100 00100 00100 00100 00100 01110",
  "4": "00010 00110 01010 10010 11111 00010 00010",
  "6": "01110 10000 10000 11110 10001 10001 01110",
  A: "01110 10001 10001 11111 10001 10001 10001",
  C: "01110 10001 10000 10000 10000 10001 01110",
  E: "11111 10000 10000 11110 10000 10000 11111",
  G: "01110 10001 10000 10111 10001 10001 01110",
  K: "10001 10010 10100 11000 10100 10010 10001",
  M: "10001 11011 10101 10101 10001 10001 10001",
  N: "10001 11001 10101 10011 10001 10001 10001",
  O: "01110 10001 10001 10001 10001 10001 01110",
  R: "11110 10001 10001 11110 10100 10010 10001",
  S: "01111 10000 10000 01110 00001 00001 11110",
  T: "11111 00100 00100 00100 00100 00100 00100",
  X: "10001 10001 01010 00100 01010 10001 10001",
};

const LETTER_ROWS = 7;
const MARGIN = 3;
export const ROWS = LETTER_ROWS + MARGIN * 2;
export const PITCH = 10;
export const SIZE = 9.1;

export type Tile = { x: number; y: number; blue: boolean; shade: 0 | 1 | 2 };

// Integer hash, so the server and every browser agree on each tile's wobble.
function noise(x: number, y: number) {
  let h = Math.imul(x + 1, 374761393) ^ Math.imul(y + 1, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) >>> 0;
}

function letterColumns(word: string) {
  const columns: string[] = [];
  for (const char of word) {
    const glyph = GLYPHS[char];
    if (!glyph) throw new Error(`No tile letter for "${char}"`);
    const rows = glyph.split(" ");
    for (let x = 0; x < rows[0].length; x++) columns.push(rows.map((r) => r[x]).join(""));
    columns.push("0".repeat(LETTER_ROWS));
  }
  columns.pop();
  return columns;
}

/** One array of tiles per column, left to right. */
export function layTiles(word: string, cols: number): Tile[][] {
  const letters = letterColumns(word);
  if (letters.length > cols - 4) throw new Error(`"${word}" does not fit in ${cols} tiles`);
  const start = Math.floor((cols - letters.length) / 2);

  return Array.from({ length: cols }, (_, x) =>
    Array.from({ length: ROWS }, (_, y) => {
      const n = noise(x, y);
      const border = x === 0 || y === 0 || x === cols - 1 || y === ROWS - 1;
      const roll = n % 100;
      return {
        x: Math.round((x * PITCH + 0.55 + ((n >>> 8) % 8) / 10) * 100) / 100,
        y: Math.round((y * PITCH + 0.55 + ((n >>> 16) % 8) / 10) * 100) / 100,
        blue: border || letters[x - start]?.[y - MARGIN] === "1",
        shade: roll < 60 ? 0 : roll < 82 ? 1 : 2,
      };
    }),
  );
}

export const COLORS = {
  blue: ["#1b4a9c", "#2558b0", "#143c85"],
  white: ["#ffffff", "#f6f7f5", "#edf0ef"],
  grout: "#c9cdcf",
};
