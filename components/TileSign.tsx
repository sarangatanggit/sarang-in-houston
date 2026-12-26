"use client";

import { useState } from "react";
import { PITCH, ROWS, SIZE, layTiles } from "@/lib/tiles";

// Phones get fewer, bigger tiles, so only the shorter words fit there.
const WIDE = {
  cols: 71,
  words: ["1464 SARANG", "MONTROSE", "TACOS", "GO ROCKETS", "GO TEXANS", "GO ASTROS"],
};
const NARROW = {
  cols: 53,
  words: ["SARANG", "MONTROSE", "TACOS", "ROCKETS", "TEXANS", "ASTROS"],
};

function Mosaic({ word, cols, className }: { word: string; cols: number; className: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${cols * PITCH + 1} ${ROWS * PITCH + 1}`}
      aria-hidden="true"
    >
      {layTiles(word, cols).map((column, i) => (
        <g key={i} style={{ "--col": i } as React.CSSProperties}>
          {column.map((t, j) => (
            <rect
              key={j}
              x={t.x}
              y={t.y}
              width={SIZE}
              height={SIZE}
              className={`${t.blue ? "b" : "w"}${t.shade}`}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function TileSign() {
  const [taps, setTaps] = useState(0);
  const at = taps % WIDE.words.length;

  return (
    <>
      <button
        type="button"
        className="sign"
        onClick={() => setTaps(taps + 1)}
        aria-label="Lay a new tile sign"
      >
        <Mosaic cols={WIDE.cols} word={WIDE.words[at]} className="sign-wide" />
        <Mosaic cols={NARROW.cols} word={NARROW.words[at]} className="sign-narrow" />
      </button>
      <span className="sr-only" aria-live="polite">
        {taps > 0 ? `The sign now says ${WIDE.words[at].toLowerCase()}` : ""}
      </span>
    </>
  );
}
