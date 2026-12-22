"use client";

import { useRef, useState } from "react";
import { skills } from "@/content/background";

export function Skills() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: React.KeyboardEvent) {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (active + move + skills.length) % skills.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="skills">
      <div className="skills-tabs" role="tablist" aria-label="Skill areas" onKeyDown={onKey}>
        {skills.map((s, i) => (
          <button
            key={s.area}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`skill-tab-${i}`}
            aria-controls={`skill-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {s.area}
          </button>
        ))}
      </div>
      <div className="skills-panels">
        {skills.map((s, i) => (
          <div key={s.area} role="tabpanel" id={`skill-panel-${i}`} aria-labelledby={`skill-tab-${i}`} data-active={i === active}>
            <ul>{s.items.map((item, n) => <li key={item} style={{ "--i": n } as React.CSSProperties}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}
