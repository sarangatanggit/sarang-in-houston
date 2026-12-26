"use client";

import { useState } from "react";
import { site } from "@/content/site";

// How far each of the four slices slides, in hundredths of the letter height.
const CUTS = [
  [0, 9, -5, 3],
  [-7, 4, 12, -3],
  [6, -10, 2, 9],
  [0, 0, 0, 0],
  [-3, 14, -9, 5],
];

export function ChoppedName() {
  const [at, setAt] = useState(0);

  return (
    <button
      type="button"
      className="name"
      onClick={() => setAt((at + 1) % CUTS.length)}
      aria-label={`${site.name}. Chop the name again`}
    >
      {CUTS[at].map((shift, slice) => (
        <span
          key={slice}
          data-name={site.name}
          className={`slice slice-${slice}`}
          style={{ transform: `translateX(${shift / 100}em)` }}
        />
      ))}
    </button>
  );
}
