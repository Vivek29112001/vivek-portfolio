"use client";

import { useEffect, useRef, useState } from "react";
import { platform, type NodeId } from "@/content/work";

const nodes: { id: NodeId; label: string; x: number; y: number; w: number }[] = [
  { id: "aws", label: "AWS accounts", x: 4, y: 6, w: 112 },
  { id: "docs", label: "Rule docs", x: 134, y: 6, w: 112 },
  { id: "question", label: "Question", x: 264, y: 6, w: 112 },
  { id: "discovery", label: "Discovery", x: 4, y: 72, w: 112 },
  { id: "compiler", label: "Compiler", x: 134, y: 72, w: 112 },
  { id: "redaction", label: "Redaction", x: 264, y: 72, w: 112 },
  { id: "evidence", label: "Stored evidence", x: 4, y: 138, w: 242 },
  { id: "planner", label: "Planner", x: 264, y: 138, w: 112 },
  { id: "synthesis", label: "Synthesis", x: 4, y: 204, w: 112 },
  { id: "verification", label: "Verification", x: 134, y: 204, w: 112 },
  { id: "retrieval", label: "Retrieval", x: 264, y: 204, w: 112 },
  { id: "answer", label: "Answer with sources", x: 4, y: 270, w: 242 },
  { id: "graph", label: "GraphRAG", x: 264, y: 270, w: 112 },
];
const edges: { from: NodeId; to: NodeId; d: string }[] = [
  { from: "aws", to: "discovery", d: "M60 42V72" },
  { from: "docs", to: "compiler", d: "M190 42V72" },
  { from: "question", to: "redaction", d: "M320 42V72" },
  { from: "discovery", to: "evidence", d: "M60 108V138" },
  { from: "compiler", to: "evidence", d: "M190 108V138" },
  { from: "redaction", to: "planner", d: "M320 108V138" },
  { from: "planner", to: "retrieval", d: "M320 174V204" },
  { from: "evidence", to: "retrieval", d: "M232 174V189H284V204" },
  { from: "evidence", to: "verification", d: "M190 174V204" },
  { from: "retrieval", to: "verification", d: "M264 222H246" },
  { from: "verification", to: "synthesis", d: "M134 222H116" },
  { from: "synthesis", to: "answer", d: "M60 240V270" },
  { from: "graph", to: "retrieval", d: "M320 270V240" },
];

export function PlatformStory() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }),
      { rootMargin: "-55% 0px -40% 0px" },
    );
    list.current?.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const lit = new Set(platform[active]?.nodes);

  return (
    <div className="story">
      <div className="story-stage">
        <svg viewBox="0 0 380 312" role="img" aria-label="Simplified platform diagram. AWS accounts and rule documents feed stored evidence. A question is redacted, then planned, retrieved, verified against evidence and turned into an answer with sources.">
          {edges.map((e) => <path key={e.d} d={e.d} className="edge" data-on={lit.has(e.from) && lit.has(e.to)} />)}
          {nodes.map((n) => (
            <g key={n.id} className="node" data-on={lit.has(n.id)} data-planned={n.id === "graph"}>
              <rect x={n.x} y={n.y} width={n.w} height="36" />
              <text x={n.x + n.w / 2} y={n.y + 23}>{n.label}</text>
            </g>
          ))}
        </svg>
      </div>
      <ol className="story-steps" ref={list}>
        {platform.map((s, i) => (
          <li key={s.name} data-index={i} data-active={i === active}>
            <h3>{s.name}</h3>
            <p>{s.built}</p>
            <p className="story-result">{s.result}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
