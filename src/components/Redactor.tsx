"use client";

import { useState } from "react";
import { redact } from "@/lib/redact";

const sample = `Why is the backups bucket public?
Scan role key: AKIAIOSFODNN7EXAMPLE
Findings DB: postgres://scanner:winter-moon-42@db.internal/findings
Send the answer to analyst@example.com`;

export function Redactor() {
  const [text, setText] = useState(sample);
  const parts = redact(text);
  const removed = parts.filter((p) => p.kind).length;

  return (
    <div className="redactor">
      <div className="redactor-pane">
        <label htmlFor="redact-input">What someone types</label>
        <textarea id="redact-input" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} rows={8} />
      </div>
      <div className="redactor-pane out">
        <h3>What the model would see</h3>
        <div className="redactor-out">
          {parts.map((p, i) => p.kind ? <mark key={`${i}-${p.kind}`}>{p.kind} removed</mark> : <span key={i}>{p.text}</span>)}
        </div>
        <p aria-live="polite">{removed === 0 ? "Nothing to remove" : `${removed} ${removed === 1 ? "secret" : "secrets"} removed`}</p>
      </div>
    </div>
  );
}
