"use client";

import Link from "next/link";
import { useState } from "react";
import { colorSets, colorStyle } from "@/content/colors";
import type { Project } from "@/content/site";
import { Print } from "./Print";

/** A framed print with a gallery wall label. Tapping it changes the colors. */
export function ProjectPrint({ project, start }: { project: Project; start: number }) {
  const [at, setAt] = useState(start);
  const colors = colorSets[at % colorSets.length];

  const how = project.team ? "How we built it" : "How I built it";

  return (
    <article className="work">
      <button
        type="button"
        className="frame"
        style={colorStyle(colors)}
        onClick={() => setAt(at + 1)}
        aria-label={`Try other colors for ${project.title}`}
      >
        <span className="print">
          <Print art={project.art} />
        </span>
      </button>
      <div className="wall-label">
        <h3>{project.title}</h3>
        <dl>
          {project.label.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          <div>
            <dt>Colors</dt>
            <dd aria-live="polite">{colors.name}</dd>
          </div>
        </dl>
        <p>{project.summary}</p>
        <Link href={`/work/${project.slug}`} aria-label={`${how}: ${project.title}`}>
          {how}
        </Link>
      </div>
    </article>
  );
}
