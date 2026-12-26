"use client";

import { useState } from "react";
import { loop } from "@/content/site";

const DOTS = ["#ffffff", "#d9482b", "#a9cbe6", "#8fbf4d", "#f6d3c0", "#ffffff"];

// Where each stop sits on the road, in the drawing's own units.
const AT = [
  [70, 150],
  [784, 280],
  [752, 520],
  [408, 520],
  [376, 280],
  [1090, 150],
];

/** An idea takes the on-ramp, goes around the Loop, and keeps driving. */
export function Loop() {
  const [paused, setPaused] = useState(false);

  return (
    <figure className={paused ? "loop is-paused" : "loop"}>
      <div className="loop-map">
        <svg viewBox="0 0 1160 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <circle cx="580" cy="375" r="225" fill="#f2b632" />
          <g fill="none" stroke="#141414" strokeWidth="38">
            <path d="M0 150H1160" />
            <circle cx="580" cy="375" r="225" />
          </g>
          <g fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="18 14">
            <path d="M0 150H1160" />
            <circle cx="580" cy="375" r="225" />
          </g>
          {/* Arrows on the road, all pointing the way you drive. */}
          <g fill="#fff" stroke="#141414" strokeWidth="6">
            {[
              [300, 150, 0],
              [905, 150, 0],
              [709, 191, 35],
              [805, 385, 92],
              [580, 600, 180],
              [355, 385, 268],
              [451, 191, 325],
            ].map(([x, y, turn]) => (
              <path
                key={`${x} ${y}`}
                d="M-13 -14L17 0L-13 14Z"
                transform={`translate(${x} ${y}) rotate(${turn})`}
              />
            ))}
          </g>
          {/* Ideas on the move. They pass under the stops. */}
          <g fill="#f2b632">
            <circle className="car" r="14" />
            <circle className="car" r="14" />
            <circle className="car" r="14" />
          </g>
          {AT.map(([x, y], i) => (
            <circle key={x} cx={x} cy={y} r="23" fill={DOTS[i]} stroke="#141414" strokeWidth="8" />
          ))}
        </svg>
        <button type="button" className="loop-pause" onClick={() => setPaused(!paused)}>
          {paused ? "Play" : "Pause"}
          <span className="sr-only"> the moving dots</span>
        </button>
        <p className="loop-middle">
          <strong>One job at a time.</strong>
          <span>Then around again with the next one.</span>
        </p>
      </div>
      <ol role="list">
        {loop.map((stop, i) => (
          <li key={stop.title}>
            <span className="dot" style={{ background: DOTS[i] }} aria-hidden="true" />
            <h3>{stop.title}</h3>
            <p>{stop.text}</p>
          </li>
        ))}
      </ol>
      <figcaption className="caption">
        My plain-words take on{" "}
        <a href="https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents">
          how Anthropic’s engineers build AI agents
        </a>
        .
      </figcaption>
    </figure>
  );
}
