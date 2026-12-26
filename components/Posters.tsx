import { sideProjects } from "@/content/site";

const ART = {
  ball: (
    <>
      <rect width="200" height="240" fill="#c8102e" />
      <circle cx="100" cy="120" r="72" fill="#f08a35" />
      <path
        d="M28 120h144M100 48v144M50 68c30 30 30 74 0 104M150 68c-30 30-30 74 0 104"
        stroke="#141414"
        strokeWidth="6"
        fill="none"
      />
    </>
  ),
  cards: (
    <>
      <rect width="200" height="240" fill="#1c4a41" />
      <g transform="translate(100 150)">
        <rect x="-36" y="-96" width="72" height="106" fill="#ffffff" transform="rotate(-26)" />
        <rect x="-36" y="-96" width="72" height="106" fill="#f2b632" />
        <rect x="-36" y="-96" width="72" height="106" fill="#e4574a" transform="rotate(26)" />
      </g>
    </>
  ),
  county: (
    <>
      <rect width="200" height="240" fill="#a9cbe6" />
      <path d="M0 176h200v64H0z" fill="#2e6f62" />
      <path d="M46 112h108v76H46z" fill="#fff7e6" />
      <path d="M66 112a34 34 0 0 1 68 0z" fill="#1b2a52" />
      <path d="M62 122v56M84 122v56M116 122v56M138 122v56" stroke="#1b2a52" strokeWidth="7" />
    </>
  ),
};

export function Posters() {
  return (
    <ul className="posters" role="list">
      {sideProjects.map((p) => (
        <li key={p.name}>
          <a href={p.url}>
            <span className="poster">
              <svg viewBox="0 0 200 240" aria-hidden="true">
                {ART[p.art]}
              </svg>
            </span>
            <strong>{p.name}</strong>
          </a>
          <p>{p.text}</p>
        </li>
      ))}
    </ul>
  );
}
