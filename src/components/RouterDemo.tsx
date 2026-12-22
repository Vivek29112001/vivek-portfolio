"use client";

import { useState } from "react";

const messages = [
  { text: "Hi, how are you?", agents: false },
  { text: "Research vector databases and write a comparison", agents: true },
];

/** Follows the routing in the Bear-AI repository. Scripted, so it needs no API key. */
export function RouterDemo() {
  const [picked, setPicked] = useState(1);
  const agents = messages[picked]?.agents ?? true;

  return (
    <div className="router">
      <div className="router-pick" role="group" aria-label="Try a message">
        {messages.map((m, i) => (
          <button key={m.text} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{m.text}</button>
        ))}
      </div>
      <svg key={picked} viewBox="0 0 400 270" role="img" aria-label={agents ? "The router sends this to the planner, which uses the researcher and writer, then combines their work." : "The router sends this straight to a direct reply."}>
        <path className="wire" data-on={!agents} d="M110 61H262" pathLength="1" />
        <path className="wire" data-on={agents} d="M60 84V128" pathLength="1" />
        <path className="wire late" data-on={agents} d="M110 151H132V114H150" pathLength="1" />
        <path className="wire late" data-on={agents} d="M110 151H132V188H150" pathLength="1" />
        <path className="wire" data-on={false} d="M110 151H132V151H150" pathLength="1" />
        <path className="wire last" data-on={agents} d="M250 114H272V151H290" pathLength="1" />
        <path className="wire last" data-on={agents} d="M250 188H272V151H290" pathLength="1" />
        {[
          { t: "Router, 8B", x: 10, y: 38, on: true },
          { t: "Direct reply", x: 262, y: 38, on: !agents, w: 128 },
          { t: "Planner", x: 10, y: 128, on: agents },
          { t: "Researcher", x: 150, y: 96, on: agents, h: 34 },
          { t: "Coder", x: 150, y: 134, on: false, h: 34 },
          { t: "Writer", x: 150, y: 172, on: agents, h: 34 },
          { t: "Analyst", x: 150, y: 210, on: false, h: 34 },
          { t: "Combine", x: 290, y: 128, on: agents },
        ].map((n) => (
          <g key={n.t} className="chip" data-on={n.on}>
            <rect x={n.x} y={n.y} width={n.w ?? 100} height={n.h ?? 46} />
            <text x={n.x + (n.w ?? 100) / 2} y={n.y + (n.h ?? 46) / 2 + 5}>{n.t}</text>
          </g>
        ))}
      </svg>
      <p aria-live="polite">
        {agents ? "Needs agents. Planned, split up, then combined into one answer." : "Simple. Skips the planner and every agent."}
      </p>
    </div>
  );
}
