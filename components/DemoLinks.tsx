import { demos } from "@/content/site";

const ART = {
  bills: (
    <>
      <rect width="360" height="200" fill="#d9482b" />
      <path d="M62 44H156V214H62Z" fill="#fff7e6" transform="rotate(-9 109 130)" />
      <path d="M128 34H226V214H128Z" fill="#f2b632" transform="rotate(4 177 124)" />
      <path d="M206 48H304V214H206Z" fill="#ffffff" transform="rotate(11 255 130)" />
      <g transform="rotate(11 255 130)" stroke="#141414" strokeWidth="6">
        <path d="M222 72H270M222 92H286" />
      </g>
      <path d="M222 142L248 168L300 108" stroke="#1b2a52" strokeWidth="18" fill="none" />
    </>
  ),
  order: (
    <>
      <rect width="360" height="200" fill="#2e6f62" />
      <circle cx="52" cy="172" r="66" fill="#f2b632" />
      <path
        d="M180 18C206 18 212 52 226 78C250 122 226 182 180 182C134 182 110 122 134 78C148 52 154 18 180 18Z"
        fill="#1c4a41"
      />
      <path
        d="M180 32C198 32 203 60 215 84C234 122 215 169 180 169C145 169 126 122 145 84C157 60 162 32 180 32Z"
        fill="#dbe58c"
      />
      <circle cx="180" cy="126" r="25" fill="#8a4b2a" />
      <circle cx="306" cy="66" r="54" fill="#fff7e6" />
      <circle cx="306" cy="66" r="45" fill="#8fbf4d" />
      <path d="M306 21V111M267 43.5L345 88.5M345 43.5L267 88.5" stroke="#fff7e6" strokeWidth="6" />
    </>
  ),
};

/** Plain links: with Link, #order would open the demo page partway down. */
export function DemoLinks() {
  return (
    <ul className="demos" role="list">
      {demos.map((d) => (
        <li key={d.url}>
          <a href={d.url}>
            <svg viewBox="0 0 360 200" aria-hidden="true">
              {ART[d.art]}
            </svg>
            <span className="demo-name">{d.name}</span>
            <span className="demo-text">{d.text}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
