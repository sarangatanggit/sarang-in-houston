export type Art = "receipt" | "stack" | "book";

// A half circle of rays behind the book.
const RAYS = Array.from({ length: 9 }, (_, i) => i * 22.5 - 90);

const ART = {
  // One sentence goes in, a finished invoice comes out.
  receipt: (
    <>
      <circle cx="262" cy="292" r="96" className="c" />
      <path
        d="M98 150H222V326L206.5 312L191 326L175.5 312L160 326L144.5 312L129 326L113.5 312L98 326Z"
        className="paper"
      />
      <path d="M116 214H186M116 236H170M116 258H178" className="line" />
      <path d="M116 286H204" className="line heavy" />
      <path d="M30 34H290V166H122L74 206V166H30Z" className="a" />
      <path d="M58 82H262M58 118H196" className="stroke" />
    </>
  ),
  // A page per contract. The two that stand out are the ones a person looks at.
  stack: (
    <g transform="rotate(-9 160 180)">
      {Array.from({ length: 48 }, (_, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        if ((col === 2 && row === 3) || (col === 4 && row === 5)) return null;
        return (
          <rect
            key={i}
            x={-24 + col * 63}
            y={-46 + row * 58}
            width="48"
            height="46"
            className={(col + row) % 3 ? "a" : "b"}
          />
        );
      })}
      <g transform="translate(126 151) rotate(14)">
        <rect x="-10" y="-12" width="72" height="76" className="c" />
        <path d="M6 12H46M6 28H38" className="line" />
      </g>
      <g transform="translate(228 267) rotate(-8)">
        <rect x="-10" y="-12" width="72" height="76" className="c" />
        <path d="M6 12H46M6 28H32" className="line" />
      </g>
    </g>
  ),
  // What people know, opened up for everyone.
  book: (
    <>
      {RAYS.map((angle) => (
        <path
          key={angle}
          d="M160 236L141 -40H179Z"
          className="b"
          transform={`rotate(${angle} 160 236)`}
        />
      ))}
      <circle cx="160" cy="206" r="78" className="c" />
      <path d="M160 226C124 196 72 192 22 208V322C72 306 124 310 160 338Z" className="paper" />
      <path d="M160 226C196 196 248 192 298 208V322C248 306 196 310 160 338Z" className="a" />
      <path d="M46 236C78 230 110 234 136 246M46 262C78 256 110 260 136 272" className="line" />
      <path
        d="M184 246C210 234 242 230 274 236M184 272C210 260 242 256 274 262"
        className="stroke thin"
      />
    </>
  ),
};

/**
 * Colors come from the CSS variables a color set puts on a parent.
 * `wide` is for the banner, where the tall receipt has to fit instead of being cropped.
 */
export function Print({ art, wide = false }: { art: Art; wide?: boolean }) {
  const fit = wide && art === "receipt" ? "meet" : "slice";
  return (
    <svg
      className="art"
      viewBox="0 0 320 360"
      preserveAspectRatio={`xMidYMid ${fit}`}
      aria-hidden="true"
    >
      {ART[art]}
    </svg>
  );
}
