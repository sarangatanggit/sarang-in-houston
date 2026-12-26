import { ImageResponse } from "next/og";
import { COLORS, PITCH, ROWS, SIZE, layTiles } from "@/lib/tiles";

export const alt = "The name Sarang laid in blue and white street tiles";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COLS = 71;

export default function OpenGraphImage() {
  const width = COLS * PITCH + 1;
  const height = ROWS * PITCH + 1;
  const tiles = layTiles("1464 SARANG", COLS)
    .flat()
    .map((t) => {
      const fill = COLORS[t.blue ? "blue" : "white"][t.shade];
      return `<rect x="${t.x}" y="${t.y}" width="${SIZE}" height="${SIZE}" fill="${fill}"/>`;
    })
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${COLORS.grout}"/>${tiles}</svg>`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 56,
        padding: 80,
        background: "#fbfcfc",
        color: "#1b2230",
      }}
    >
      <img
        alt=""
        src={`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`}
        width={1040}
        height={Math.round((1040 * height) / width)}
      />
      <div style={{ fontSize: 44, lineHeight: 1.3 }}>
        AI helpers that do the paperwork, and check with a person first. Made in Houston.
      </div>
    </div>,
    size,
  );
}
