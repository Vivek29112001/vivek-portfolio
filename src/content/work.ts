export type WorkItem = { name: string; built: string; result: string };

/** Results marked "estimated" are estimates on the resume too. Keep both in step. */
export const cybercube: WorkItem[] = [
  {
    name: "Investigation layer",
    built: "Answers analysts’ questions over stored AWS scan evidence, and cites the source for each answer.",
    result: "Estimated 60% less manual investigation time",
  },
  {
    name: "Multi-agent workflow",
    built: "LangGraph agents plan, retrieve, verify and synthesize, calling AWS tools over MCP.",
    result: "Claims without stored evidence are rejected",
  },
  {
    name: "Rule compiler",
    built: "Turns cloud providers’ rule documentation into executable checks, replacing checks written by hand.",
    result: "Estimated 70% less effort to add a rule",
  },
  {
    name: "Cost and safety controls",
    built: "Ranks evidence before the model sees it, fails over between models, and strips keys, tokens and database credentials from every LLM call.",
    result: "Estimated 40–50% fewer tokens per query",
  },
  {
    name: "Discovery and batch scans",
    built: "Finds resources across a whole AWS account. Durable workers use PostgreSQL leases, so a scan can pause and resume.",
    result: "One scan covers every enabled region",
  },
  {
    name: "Anomaly detection",
    built: "Python pipelines for infrastructure monitoring, using Isolation Forest and statistical thresholds.",
    result: "About 40% fewer false-positive alerts",
  },
  {
    name: "Service delivery",
    built: "AI services shipped as FastAPI and Docker microservices through CI/CD, with caching and query tuning.",
    result: "30% lower API latency",
  },
  {
    name: "GraphRAG",
    built: "A Neo4j graph of identities, policies, resources and findings, for attack-path questions that need several hops.",
    result: "In progress",
  },
];

export const jio = [
  "Shipped features for MyJio and JioSaavn that feed personalization and recommendation pipelines used by millions of people a day.",
  "Added caching to backend API data flows, which sped up content delivery and took load off the backend.",
  "Rebuilt legacy frontend modules in React, with a smaller bundle and faster loading on mobile.",
];
