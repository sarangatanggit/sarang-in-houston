"use client";

import Link from "next/link";
import { useState } from "react";
import { colorwayStyle, colorways } from "@/content/colorways";
import type { Project } from "@/content/site";
import { Sneaker } from "./Sneaker";

/** A framed sneaker print with a shoebox label for a wall label. */
export function ProjectPrint({ project, start }: { project: Project; start: number }) {
  const [at, setAt] = useState(start);
  const colorway = colorways[at % colorways.length];

  return (
    <article className="work">
      <button
        type="button"
        className="frame"
        style={colorwayStyle(colorway)}
        onClick={() => setAt(at + 1)}
        aria-label={`Try another colorway for ${project.title}`}
      >
        <span className="print">
          <Sneaker pattern={project.pattern} />
        </span>
      </button>
      <div className="box-label">
        <h3>{project.title}</h3>
        <dl>
          {project.label.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          <div>
            <dt>Colorway</dt>
            <dd aria-live="polite">{colorway.name}</dd>
          </div>
        </dl>
        <p>{project.summary}</p>
        <Link href={`/work/${project.slug}`} aria-label={`How I built it: ${project.title}`}>
          How I built it
        </Link>
      </div>
    </article>
  );
}
