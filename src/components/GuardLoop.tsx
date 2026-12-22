const steps = [
  { label: "Detect", x: 200, y: 46 },
  { label: "Analyze", x: 336, y: 182 },
  { label: "Remediate", x: 200, y: 318 },
  { label: "Verify", x: 64, y: 182 },
];

/** The review loop. A finding circles until it passes, then the merge is allowed or blocked. */
export function GuardLoop() {
  return (
    <svg className="loop" viewBox="-12 0 424 364" role="img" aria-label="CodeGuard AI loop: detect, analyze, remediate, verify, repeated.">
      <circle className="loop-track" cx="200" cy="182" r="136" />
      <circle className="loop-run" cx="200" cy="182" r="136" pathLength="100" />
      <text className="loop-centre" x="200" y="176">Local network</text>
      <text className="loop-sub" x="200" y="200">code stays here</text>
      {steps.map((s, i) => (
        <g key={s.label} className="loop-step" style={{ "--i": i } as React.CSSProperties}>
          <rect x={s.x - 62} y={s.y - 23} width="124" height="46" />
          <text x={s.x} y={s.y + 6}>{s.label}</text>
        </g>
      ))}
    </svg>
  );
}
