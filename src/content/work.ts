export type NodeId =
  | "aws" | "discovery" | "docs" | "compiler" | "question" | "redaction" | "evidence"
  | "planner" | "retrieval" | "verification" | "synthesis" | "graph" | "answer";

export type Step = { name: string; built: string; result: string; nodes: NodeId[] };

/** What I built on the platform, in the order the diagram tells it. */
export const platform: Step[] = [
  {
    name: "Find everything in the account",
    built: "Account-wide, multi-region resource discovery. Durable workers hold PostgreSQL leases, so a scan can pause and resume.",
    result: "One scan covers every enabled region, instead of a manual run per region.",
    nodes: ["aws", "discovery", "evidence"],
  },
  {
    name: "Turn rule documents into checks",
    built: "A compiler reads cloud providers’ rule documentation and produces executable checks. It replaced checks written by hand, one per rule.",
    result: "An estimated 70% less effort to add a rule.",
    nodes: ["docs", "compiler", "evidence"],
  },
  {
    name: "Strip secrets before any model call",
    built: "A redaction guardrail removes cloud keys, tokens and database credentials. Evidence ranking sends only relevant records, and calls fail over between models.",
    result: "An estimated 40–50% fewer tokens per query.",
    nodes: ["question", "redaction", "retrieval"],
  },
  {
    name: "Make agents check each other",
    built: "A LangGraph workflow plans, retrieves, verifies and synthesizes, calling AWS tools over MCP.",
    result: "The verification agent rejects claims that stored evidence doesn’t back.",
    nodes: ["planner", "retrieval", "verification", "synthesis", "evidence"],
  },
  {
    name: "Answer with sources",
    built: "The investigation layer answers analysts’ questions in plain language, and cites the scan evidence behind each answer.",
    result: "An estimated 60% less manual investigation time.",
    nodes: ["question", "evidence", "synthesis", "answer"],
  },
  {
    name: "Next: follow the attack path",
    built: "A GraphRAG layer on Neo4j that links identities, policies, resources and findings, for questions that need several hops.",
    result: "In progress.",
    nodes: ["graph", "retrieval"],
  },
];

/** `after` is what remains when "before" is 100. */
export const impact = [
  { label: "Manual investigation time", change: "60%", after: 40, note: "Estimated" },
  { label: "Effort to add a new rule", change: "70%", after: 30, note: "Estimated" },
  { label: "Tokens per query", change: "40–50%", after: 55, note: "Estimated" },
  { label: "False-positive alerts", change: "40%", after: 60, note: "Approximate" },
  { label: "API latency", change: "30%", after: 70, note: "After caching and query tuning" },
];

export const career = [
  {
    when: "June 2025 to present",
    role: "Senior Software Engineer (AI Engineering)",
    where: "CyberCube Services, New Delhi. Promoted from Software Engineer in April 2026.",
    points: [
      "Core engineer on the AI-driven cloud security and compliance platform shown above.",
      "Built anomaly-detection pipelines in Python with Isolation Forest and statistical thresholds.",
      "Shipped AI services as FastAPI and Docker microservices through CI/CD.",
    ],
  },
  {
    when: "January 2024 to May 2025",
    role: "Software Developer (SDE-1)",
    where: "Jio Platforms",
    points: [
      "Shipped features for MyJio and JioSaavn that feed recommendation pipelines used by millions of people a day.",
      "Added caching to backend API data flows, taking load off high-traffic services.",
      "Rebuilt legacy frontend modules in React, with a smaller bundle and faster loading on mobile.",
    ],
  },
  {
    when: "October to December 2023",
    role: "Teaching Assistant",
    where: "Coding Ninjas",
    points: ["Mentored students in Python, data structures and algorithms, and reviewed their code."],
  },
];
