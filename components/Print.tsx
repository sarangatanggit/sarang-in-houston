export type Art = "receipt" | "stack" | "crate" | "covered";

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
  // A crate of groceries, ready for pickup.
  crate: (
    <>
      <circle cx="160" cy="150" r="128" className="b" />
      <path d="M52 114L82 78V50H122V78L152 114V250H52Z" className="paper" />
      <path d="M52 146H152V190H52Z" className="a" />
      <path d="M176 92C176 66 196 54 222 54C248 54 268 66 268 92V250H176Z" className="c" />
      <path d="M198 92L220 114M226 82L248 104" className="line" />
      <circle cx="164" cy="204" r="46" className="ground" />
      <path d="M164 164C164 148 172 138 186 134" className="line" />
      <path d="M24 214H296V262H24ZM24 274H296V322H24Z" className="a" />
      <path d="M40 214H64V322H40ZM256 214H280V322H256Z" className="paper" />
      <path d="M96 238H224" className="stroke" />
    </>
  ),
  // Work that stays private: a frame with a cloth over it.
  covered: (
    <>
      <path d="M52 70H268V320H52Z" className="a" />
      <path d="M72 90H248V300H72Z" className="b" />
      <path
        d="M36 52H284V214C272 236 256 236 244 216C232 250 210 254 196 224C184 262 158 264 146 228C132 252 110 250 100 220C86 242 50 240 36 212Z"
        className="c"
      />
      <path
        d="M100 220C104 170 98 120 106 84M146 228C150 180 142 150 148 116M196 224C190 170 200 130 194 84M244 216C240 176 248 150 242 120"
        className="line"
      />
    </>
  ),
};

/**
 * Colors come from the CSS variables a color set puts on a parent.
 * `wide` is for the banner, where tall drawings have to fit instead of being cropped.
 */
export function Print({ art, wide = false }: { art: Art; wide?: boolean }) {
  const fit = wide && art !== "stack" ? "meet" : "slice";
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
