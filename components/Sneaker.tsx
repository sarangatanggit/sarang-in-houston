import { useId } from "react";

export type Pattern = "lines" | "grid" | "sun";

const UPPER =
  "M112 326C104 280 118 244 120 204C122 160 112 132 122 100C130 80 158 78 170 98C186 126 222 128 256 104L276 104C290 146 330 186 420 226C466 240 526 240 562 268C584 286 590 306 588 326Z";
const PANEL =
  "M186 326C176 262 164 214 170 150C196 158 226 152 250 138C272 184 316 226 366 248C388 258 404 274 408 326Z";
const LACES = [
  [284, 136],
  [303, 163],
  [327, 188],
  [355, 210],
  [385, 229],
];
const HOLES = [
  [452, 250],
  [474, 254],
  [496, 260],
  [462, 267],
  [484, 272],
];

function PanelArt({ pattern }: { pattern: Pattern }) {
  if (pattern === "lines") {
    return Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x="150" y={164 + i * 22} width="280" height="9" className="mark" />
    ));
  }
  if (pattern === "grid") {
    // One page per contract. The two in another color are the ones a person looks at.
    return Array.from({ length: 77 }, (_, i) => {
      const col = i % 11;
      const row = Math.floor(i / 11);
      const flagged = (col === 3 && row === 4) || (col === 6 && row === 5);
      return (
        <rect
          key={i}
          x={160 + col * 26}
          y={140 + row * 30}
          width="19"
          height="23"
          className={flagged ? "over" : "mark"}
        />
      );
    });
  }
  return (
    <>
      <circle cx="280" cy="262" r="60" className="mark" />
      <path d="M220 262a60 60 0 0 1 120 0z" className="tongue" />
    </>
  );
}

/** Colors come from the CSS variables a colorway sets on a parent. */
export function Sneaker({ pattern }: { pattern: Pattern }) {
  const id = useId();
  return (
    <svg className="sneaker" viewBox="60 40 580 350" aria-hidden="true">
      <clipPath id={`${id}-upper`}>
        <path d={UPPER} />
      </clipPath>
      <clipPath id={`${id}-panel`}>
        <path d={PANEL} />
      </clipPath>
      <path d="M246 140L240 82C258 66 296 64 316 78L346 204L300 204Z" className="tongue" />
      <path d={UPPER} className="base" />
      <g clipPath={`url(#${id}-panel)`}>
        <rect x="150" y="100" width="280" height="230" className="panel" />
        <PanelArt pattern={pattern} />
      </g>
      <g clipPath={`url(#${id}-upper)`} className="over">
        <path d="M90 340V196H112C160 210 190 256 196 340Z" />
        <path d="M100 70H170C180 112 198 124 226 118L214 146C182 150 146 138 100 140Z" />
        <path d="M250 96H284C292 140 330 178 440 224V236C436 250 424 262 410 268C330 246 262 188 238 116Z" />
        <path d="M410 340C414 292 444 278 480 284C516 290 540 272 556 250L620 260V340Z" />
      </g>
      <g className="over">
        {HOLES.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" />
        ))}
      </g>
      {LACES.map(([x, y]) => (
        <path key={x} d={`M${x - 25} ${y + 15}L${x + 17} ${y - 15}`} className="lace" />
      ))}
      <path
        d="M100 316H586C598 312 612 316 610 328C608 342 600 350 592 354H112C96 352 94 326 100 316Z"
        className="sole"
      />
      <path d="M102 350H598C590 364 572 370 546 370H122C108 368 102 360 102 350Z" className="out" />
      <path d="M112 333H594" className="stitch" />
    </svg>
  );
}
