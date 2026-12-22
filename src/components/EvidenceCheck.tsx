"use client";

import { useState } from "react";
import { questions } from "@/content/evidence";

export function EvidenceCheck() {
  const [active, setActive] = useState(0);
  const [asked, setAsked] = useState(false);
  const current = questions[active] ?? questions[0]!;

  return (
    <section className="check" aria-labelledby="check-title">
      <h2 id="check-title">Ask, and see what holds up</h2>
      <div className="check-questions" role="group" aria-label="Questions">
        {questions.map((q, i) => (
          <button
            key={q.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setAsked(true);
            }}
          >
            {q.ask}
          </button>
        ))}
      </div>
      <div aria-live="polite">
      <div className="check-result" data-asked={asked} key={current.id}>
        <ul>
          {current.evidence.map((e) => (
            <li key={e.claim} data-accepted={e.accepted}>
              <span className="claim">{e.claim}</span>
              <span className="source">{e.source}</span>
              <span className="verdict">{e.accepted ? "Accepted" : `Rejected. ${e.reason}`}</span>
            </li>
          ))}
        </ul>
        <p className="answer">{current.answer}</p>
      </div>
      </div>
      <p className="check-note">
        Scripted from my resume and public code. It copies the verify step I build into agents; no model runs here.
      </p>
    </section>
  );
}
