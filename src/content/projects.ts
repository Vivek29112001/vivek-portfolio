/** Company work. Keep to what the resume says: no product name, code, client or internal detail. */
export const cloud = {
  name: "AI cloud security platform",
  owner: "Built with my team at CyberCube, which owns the code.",
  summary: "Security teams ask about their AWS accounts in plain language. Agents look it up over MCP and answer with evidence.",
  detail:
    "I’m a core engineer on it. LangGraph agents plan the question, call AWS tools through MCP, and check every claim against stored scan evidence before anyone sees an answer.",
  results: [
    { value: "60%", label: "less manual investigation time, estimated" },
    { value: "70%", label: "less effort to add a compliance rule, estimated" },
    { value: "40–50%", label: "fewer tokens per query, estimated" },
  ],
  stack: ["Python", "FastAPI", "LangGraph", "MCP", "PostgreSQL", "Docker", "AWS", "Neo4j (in progress)"],
};

export type Investigation = {
  ask: string;
  calls: { service: string; action: string; found: string }[];
  verified: boolean;
  answer: string;
};

/** Invented sample data that shows the flow. Not from a real account. */
export const investigations: Investigation[] = [
  {
    ask: "Is any storage bucket public?",
    calls: [
      { service: "S3", action: "List buckets", found: "3 buckets" },
      { service: "S3", action: "Read public access settings", found: "Off for “site-assets”" },
      { service: "S3", action: "Read bucket policy", found: "Allows anyone to read" },
    ],
    verified: true,
    answer: "Yes, one. “site-assets” can be read by anyone, based on its access settings and policy.",
  },
  {
    ask: "Who can delete backups?",
    calls: [
      { service: "IAM", action: "List roles", found: "12 roles" },
      { service: "IAM", action: "Read attached policies", found: "2 allow delete" },
      { service: "S3", action: "Read bucket policy", found: "No deny rule" },
    ],
    verified: true,
    answer: "Two roles: “ops-admin” and “backup-writer”. Nothing in the bucket policy stops them.",
  },
  {
    ask: "Did anyone log in from a new country?",
    calls: [
      { service: "Evidence", action: "Search sign-in records", found: "None stored" },
      { service: "Verify", action: "Check the draft answer", found: "No evidence behind it" },
    ],
    verified: false,
    answer: "Can’t say. The scan holds no sign-in records, so the draft answer was rejected.",
  },
];

export const codeguard = {
  name: "CodeGuard AI",
  summary: "Reviews GitHub pull requests for security flaws, and the source code never leaves the local network.",
  detail:
    "Semgrep and Bandit scan the change. A LangGraph loop then works through the findings with context from the same repository, and a GitHub Checks webhook blocks unsafe merges.",
  results: [
    { value: "50%", label: "fewer false positives to read, estimated" },
    { value: "40%", label: "less manual review time per pull request, estimated" },
    { value: "Zero", label: "per-token API cost, because the model runs locally" },
  ],
  stack: ["LangGraph", "Ollama", "DeepSeek-Coder", "ChromaDB", "FastAPI", "Semgrep", "Bandit", "GitHub Checks API"],
};

export const bear = {
  name: "Bear_AI",
  summary: "A multi-agent assistant built from scratch, with no agent framework.",
  detail:
    "A small model checks each message first. Simple ones get a direct reply. Bigger ones are planned, split between specialist agents, and combined into one answer.",
  stack: ["Next.js", "React", "TypeScript", "Groq", "ReAct", "Tool calling"],
  demo: "https://bear-ai-v7ak.vercel.app",
  code: "https://github.com/Vivek29112001/Bear-AI",
};

export const moreCode = [
  {
    name: "ServiceMate",
    text: "Helpdesk agent that works inside a 3,000-token context window. On 39 fixed test cases, a longer prompt made the 20B model worse: 30 passed, down from 33. BITS Pilani group project.",
    href: "https://github.com/Vivek29112001/ServiceMate_Apartment_Society_Helpdesk",
  },
  {
    name: "NeuraFlow",
    text: "Turns a feature spec into a design, code, tests and a review. LangGraph coordinates agents that each run as their own FastAPI service.",
    href: "https://github.com/Vivek29112001/Neura-Flow-AI",
  },
  {
    name: "LangChain docs assistant",
    text: "Retrieval chatbot over LangChain’s documentation, with FAISS and Jina embeddings.",
    href: "https://github.com/Vivek29112001/Langchain_Web_AI",
  },
  {
    name: "Telecom churn pipeline",
    text: "Scheduled data pipeline on Prefect Cloud over 7,043 customer records. Group project.",
    href: "https://github.com/Vivek29112001/Churn_Project",
  },
];
