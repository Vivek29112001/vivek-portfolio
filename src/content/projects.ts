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
