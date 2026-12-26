import { useEffect, useRef } from "react";
import type { Lang } from "./lang";
import { useReadAloud } from "./useReadAloud";

const TEXT: Record<Lang, { undo: string; listen: string }> = {
  en: { undo: "Undo", listen: "Listen" },
  es: { undo: "Deshacer", listen: "Escuchar" },
  vi: { undo: "Hoàn tác", listen: "Nghe" },
};

type DeskBarProps = { place: string; words: string; lang: Lang; onUndo?: () => void };

/** Where the visitor is, undo, and read aloud. */
export function DeskBar({ place, words, lang, onUndo }: DeskBarProps) {
  const reader = useReadAloud(words, lang);
  const t = TEXT[lang];
  return (
    <div className="desk-bar">
      <span>{place}</span>
      {onUndo && (
        <button type="button" className="desk-link" onClick={onUndo}>
          {t.undo}
        </button>
      )}
      {reader.available && (
        <button
          type="button"
          className="desk-listen"
          aria-pressed={reader.on}
          onClick={reader.toggle}
        >
          <Speaker />
          {t.listen}
        </button>
      )}
    </div>
  );
}

function Speaker() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor" />
      <path
        d="M16 8.5a5 5 0 0 1 0 7M18.7 5.8a9 9 0 0 1 0 12.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

/** After each decision, brings the next question into view and to screen readers. */
export function useNextQuestion(decisions: number) {
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const seen = useRef(decisions);

  useEffect(() => {
    if (decisions === seen.current) return;
    seen.current = decisions;
    heading.current?.focus({ preventScroll: true });
    const top = root.current?.querySelector(".desk-bar");
    if (top && (top.getBoundingClientRect().top < 0 || window.innerWidth < 900)) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      top.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    }
  }, [decisions]);

  return { root, heading };
}
