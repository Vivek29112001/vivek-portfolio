"use client";

import { impact } from "@/content/work";
import { useSeen } from "@/lib/hooks";

export function Impact() {
  const { ref, seen } = useSeen<HTMLUListElement>(0.3);
  return (
    <ul className="impact" ref={ref} data-seen={seen}>
      {impact.map((m, i) => (
        <li key={m.label} style={{ "--after": m.after / 100, "--i": i } as React.CSSProperties}>
          <div className="impact-bar" aria-hidden="true"><span /></div>
          <div>
            <p className="impact-change"><span className="sr-only">Down </span>{m.change}<span className="impact-less"> less</span></p>
            <h3>{m.label}</h3>
            <p className="impact-note">{m.note}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
