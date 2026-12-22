"use client";

import { useState } from "react";
import { investigations } from "@/content/projects";

/** Replays a sample investigation. CSS staggers the calls, and a new key restarts them. */
export function McpDemo() {
  const [picked, setPicked] = useState(0);
  const run = investigations[picked] ?? investigations[0]!;

  return (
    <div className="mcp">
      <div className="mcp-asks" role="group" aria-label="Ask about a sample AWS account">
        {investigations.map((q, i) => (
          <button key={q.ask} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{q.ask}</button>
        ))}
      </div>
      <div className="mcp-run" key={run.ask} style={{ "--n": run.calls.length } as React.CSSProperties}>
        <p className="mcp-title">What the agents look up</p>
        <ol>
          {run.calls.map((c, i) => (
            <li key={c.action} style={{ "--i": i } as React.CSSProperties}>
              <span className="mcp-service">{c.service}</span>
              <span className="mcp-action">{c.action}</span>
              <span className="mcp-found">{c.found}</span>
            </li>
          ))}
        </ol>
        <div className="mcp-answer" data-verified={run.verified}>
          <span className="stamp">{run.verified ? "Verified" : "Rejected"}</span>
          <p>{run.answer}</p>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{run.answer}</p>
      <p className="mcp-note">Sample data that shows the flow. Not a real account or the real product.</p>
    </div>
  );
}
