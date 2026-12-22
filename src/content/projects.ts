export type Project = {
  name: string;
  summary: string;
  how: string;
  decision: { title: string; text: string };
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "CodeGuard AI",
    summary: "Reviews GitHub pull requests for security flaws without sending source code to anyone.",
    how: "Semgrep and Bandit scan the change. A LangGraph loop then detects, analyzes, remediates and verifies, using context retrieved from the same repository. A GitHub Checks webhook blocks unsafe merges.",
    decision: {
      title: "Why a local model",
      text: "Private code should not leave the network. DeepSeek-Coder on Ollama keeps it there, with no per-token bill.",
    },
    stack: ["LangGraph", "Ollama", "DeepSeek-Coder", "ChromaDB", "FastAPI", "Semgrep", "Bandit"],
    links: [],
  },
  {
    name: "Bear_AI",
    summary: "A multi-agent assistant written from scratch, with no agent framework.",
    how: "A small model decides whether a message needs agents at all. If it does, a larger one splits the task between a researcher, coder, writer and analyst, runs them in parallel or in order, and combines the results.",
    decision: {
      title: "Why a router comes first",
      text: "Planning, running agents and combining their work takes several model calls. An 8B router checks each message first, so a simple one skips all of that.",
    },
    stack: ["Next.js", "TypeScript", "Groq", "Llama 3", "Tool calling"],
    links: [
      { label: "Open the live demo", href: "https://bear-ai-v7ak.vercel.app" },
      { label: "Read the code", href: "https://github.com/Vivek29112001/Bear-AI" },
    ],
  },
  {
    name: "ServiceMate",
    summary: "An apartment helpdesk agent that has to work inside a 3,000-token context window. BITS Pilani group project.",
    how: "The model only proposes actions. Code validates them, asks the resident to confirm any booking or complaint, then writes to the database. A context budget decides which memories fit on each turn.",
    decision: {
      title: "What the tests showed",
      text: "On a fixed set of 39 cases, our longer second prompt made the 20B model worse: 30 passed, down from 33. The 120B model passed 32 with the same prompt.",
    },
    stack: ["Python", "SQLite", "Groq", "GPT-OSS 20B and 120B"],
    links: [
      { label: "Read the code and results", href: "https://github.com/Vivek29112001/ServiceMate_Apartment_Society_Helpdesk" },
    ],
  },
  {
    name: "NeuraFlow",
    summary: "Takes a feature spec and drafts the design, code, tests and review.",
    how: "An architect agent writes the design. Frontend and backend agents then work in parallel, tests are generated and run, and a reviewer reads the result.",
    decision: {
      title: "Why separate services",
      text: "Each agent is its own FastAPI service and LangGraph only coordinates them, so any agent can be changed or deployed alone.",
    },
    stack: ["LangGraph", "FastAPI", "Pydantic", "Docker", "Groq"],
    links: [{ label: "Read the code", href: "https://github.com/Vivek29112001/Neura-Flow-AI" }],
  },
];

export const moreCode = [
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
  {
    name: "Heart disease classifiers",
    text: "Six models compared on one public dataset. Coursework, not for clinical use.",
    href: "https://github.com/Vivek29112001/Heart_Disease_ML_",
  },
];
