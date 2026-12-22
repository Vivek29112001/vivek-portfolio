export type Evidence = { claim: string; source: string; accepted: boolean; reason?: string };
export type Question = { id: string; ask: string; evidence: Evidence[]; answer: string };

/**
 * A scripted walk through the verify step of my agent work. No model runs here.
 * Every record must be traceable to the resume or a public repository.
 */
export const questions: Question[] = [
  {
    id: "production",
    ask: "Have you shipped AI to production?",
    evidence: [
      { claim: "Built the LLM investigation layer for a cloud security platform", source: "CyberCube, 2025 to now", accepted: true },
      { claim: "Ships AI services as FastAPI and Docker microservices", source: "CyberCube, 2025 to now", accepted: true },
      { claim: "Bear_AI is live on Vercel", source: "Public demo", accepted: false, reason: "A demo is not production use" },
    ],
    answer: "Yes. The platform lets security teams question their AWS scan results, and the answers cite the evidence behind them.",
  },
  {
    id: "honest",
    ask: "How do you keep LLM answers honest?",
    evidence: [
      { claim: "A verification agent rejects claims with no stored evidence", source: "CyberCube, multi-agent workflow", accepted: true },
      { claim: "Three model and prompt runs on the same 39 test cases", source: "ServiceMate repository", accepted: true },
      { claim: "A 39 out of 39 pass rate", source: "ServiceMate repository", accepted: false, reason: "That run used fixed rules, not an LLM" },
    ],
    answer: "I check them in code. Claims need evidence before they reach the user, and prompt changes have to pass a fixed test set.",
  },
  {
    id: "cost",
    ask: "Can you bring LLM costs down?",
    evidence: [
      { claim: "Evidence ranking cuts tokens per query by an estimated 40–50%", source: "CyberCube, cost controls", accepted: true },
      { claim: "An 8B router lets simple messages skip the multi-agent run", source: "Bear-AI repository", accepted: true },
      { claim: "Runs code review on a local model, with no per-token bill", source: "CodeGuard AI, resume", accepted: true },
    ],
    answer: "Yes. I send the model less, and I use a smaller model wherever it does the job.",
  },
  {
    id: "foundation",
    ask: "Have you trained a foundation model?",
    evidence: [
      { claim: "Deep learning coursework at BITS Pilani", source: "M.Tech, in progress", accepted: false, reason: "Coursework is not training one" },
      { claim: "Isolation Forest models for monitoring", source: "CyberCube, anomaly detection", accepted: false, reason: "Classical ML, a different job" },
    ],
    answer: "No, so I don’t claim it. I build reliable systems on top of hosted and local models.",
  },
];
