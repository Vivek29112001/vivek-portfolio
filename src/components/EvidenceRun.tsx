"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { questions } from "@/content/evidence";

const stages = ["Plan", "Retrieve", "Verify", "Answer"];
const DONE = 99;

/**
 * Steps: 0 plan, 1 retrieve, 2..n+1 verify one record each, then answer.
 * Every panel is in the page from the start, so nothing shifts and nothing needs JavaScript to be read.
 */
export function EvidenceRun() {
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(DONE);
  const [ready, setReady] = useState(false);
  const timers = useRef<number[]>([]);

  const run = useCallback((index: number) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setActive(index);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(DONE);
      return;
    }
    setStep(0);
    const count = questions[index]?.evidence.length ?? 0;
    const at = (ms: number, next: number) => timers.current.push(window.setTimeout(() => setStep(next), ms));
    at(450, 1);
    for (let i = 0; i < count; i++) at(1250 + i * 520, 2 + i);
    at(1250 + count * 520 + 250, DONE);
  }, []);

  useEffect(() => {
    const start = window.setTimeout(() => {
      setReady(true);
      run(0);
    }, 500);
    const pending = timers;
    return () => {
      clearTimeout(start);
      pending.current.forEach(clearTimeout);
    };
  }, [run]);

  const stage = step === DONE ? 3 : Math.min(step, 2);

  return (
    <section className="run" aria-labelledby="run-title" data-ready={ready}>
      <h2 id="run-title">Ask, and see what holds up</h2>
      <div className="run-questions" role="group" aria-label="Questions">
        {questions.map((q, i) => (
          <button key={q.id} type="button" aria-pressed={i === active} onClick={() => run(i)}>{q.ask}</button>
        ))}
      </div>
      <ol className="run-stages" aria-hidden="true" style={{ "--at": stage } as React.CSSProperties}>
        {stages.map((s, i) => <li key={s} data-on={i <= stage}>{s}</li>)}
      </ol>
      <div className="run-panels">
        {questions.map((q, qi) => {
          const mine = qi === active;
          return (
            <div key={q.id} className="run-panel" data-active={mine}>
              <ul>
                {q.evidence.map((e, i) => (
                  <li
                    key={e.claim}
                    data-accepted={e.accepted}
                    data-in={mine && step >= 1}
                    data-checked={mine && step >= 2 + i}
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <span className="claim">{e.claim}</span>
                    <span className="source">{e.source}</span>
                    <span className="stamp">{e.accepted ? "Accepted" : "Rejected"}</span>
                    {e.reason && <span className="reason">{e.reason}</span>}
                  </li>
                ))}
              </ul>
              <p className="answer" data-in={mine && step === DONE}>{q.answer}</p>
            </div>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{ready && step === DONE ? questions[active]?.answer : ""}</p>
      <p className="run-note">Scripted from my resume and public code. No model runs here.</p>
    </section>
  );
}
