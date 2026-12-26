"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { colorSets, colorStyle } from "@/content/colors";
import { inProgress, projects } from "@/content/site";
import { Print } from "./Print";

const pieces = [
  ...projects.map((p) => ({
    ...p,
    url: `/work/${p.slug}`,
    how: p.team ? "How we built it" : "How I built it",
  })),
  { ...inProgress, url: null, how: null },
];

const SPEED = { duration: 340, easing: "cubic-bezier(0.2, 0.9, 0.25, 1)" };

/** The transform that makes `el` sit exactly over `from`. */
function over(el: Element, from: Element) {
  const a = from.getBoundingClientRect();
  const b = el.getBoundingClientRect();
  return `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})`;
}

/** Framed prints hung together. Opening one walks you up to it; closing walks you back. */
export function Gallery() {
  const [at, setAt] = useState<number | null>(null);
  // Each piece starts on its own color set. The small one gets the last.
  const [colors, setColors] = useState([0, 1, 2, 4]);
  const dialog = useRef<HTMLDialogElement>(null);
  const zoomed = useRef<HTMLButtonElement>(null);
  const frames = useRef<(HTMLButtonElement | null)[]>([]);
  const isOpen = at !== null;

  function animate(direction: "normal" | "reverse") {
    const el = zoomed.current;
    const from = at === null ? null : frames.current[at];
    if (!el || !from || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return el.animate(
      { transformOrigin: ["0 0", "0 0"], transform: [over(el, from), "none"] },
      { ...SPEED, direction },
    );
  }

  useEffect(() => {
    if (!isOpen || dialog.current?.open) return;
    dialog.current?.showModal();
    animate("normal");
    // Only on opening, not when moving to the next piece.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  async function close() {
    const el = dialog.current;
    if (!el?.open || el.dataset.closing) return;
    el.dataset.closing = "true";
    await animate("reverse")?.finished.catch(() => {});
    delete el.dataset.closing;
    el.close();
  }

  const piece = at === null ? null : pieces[at];
  const set = at === null ? colorSets[0] : colorSets[colors[at] % colorSets.length];

  return (
    <>
      <p className="caption">Tap a frame for a closer look.</p>
      <div className="wall">
        {pieces.map((p, i) => (
          <article key={p.title} className={`work hang-${p.art}`}>
            <button
              type="button"
              className="frame"
              ref={(el) => {
                frames.current[i] = el;
              }}
              style={colorStyle(colorSets[colors[i] % colorSets.length])}
              onClick={() => setAt(i)}
              aria-label={`Look closer: ${p.title}`}
              aria-haspopup="dialog"
            >
              <span className="print">
                <Print art={p.art} />
              </span>
            </button>
            <div className="tag">
              <h3>{p.url ? <Link href={p.url}>{p.title}</Link> : p.title}</h3>
              <p>{p.short}</p>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="closer"
        aria-label={piece?.title}
        onClose={() => {
          if (at !== null) frames.current[at]?.focus({ preventScroll: true });
          setAt(null);
        }}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {piece && at !== null && (
          <div className="closer-inner">
            <div className="closer-bar">
              <button type="button" onClick={close}>
                <span aria-hidden="true">← </span>Back to the wall
              </button>
              <button type="button" onClick={() => setAt((at + 1) % pieces.length)}>
                Next<span aria-hidden="true"> →</span>
              </button>
            </div>
            <div className={`closer-work hang-${piece.art}`}>
              <button
                type="button"
                className="frame"
                ref={zoomed}
                style={colorStyle(set)}
                onClick={() => setColors(colors.map((c, i) => (i === at ? c + 1 : c)))}
                aria-label="Try other colors"
              >
                <span className="print">
                  <Print art={piece.art} />
                </span>
              </button>
              <div className="wall-label">
                <h2 aria-live="polite">{piece.title}</h2>
                <dl>
                  {piece.label.map(([term, value]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                  <div>
                    <dt>Colors</dt>
                    <dd aria-live="polite">{set.name}</dd>
                  </div>
                </dl>
                <p>{piece.summary}</p>
                {piece.url && <Link href={piece.url}>{piece.how}</Link>}
                <p className="caption">Tap the print to change its colors.</p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
