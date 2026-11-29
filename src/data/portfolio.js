export const profile = {
  name: "Raje Abhilash",
  github: "https://github.com/rajeabhilash",
  resume: "/raje-abhilash-resume.txt",
};

export const projects = [
  {
    number: "01",
    name: "Examenia",
    category: "AI / LEARNING",
    year: "2026",
    description:
      "A topic becomes a focused learning challenge. Generate MCQs, test understanding, and review answers with immediate feedback.",
    repository: "https://github.com/rajeabhilash/Examenia",
    tags: ["React", "Python", "FastAPI", "PostgreSQL", "LLMs"],
    preview: "challenge",
  },
  {
    number: "02",
    name: "BankMCP",
    category: "AI / TOOLING",
    year: "2026",
    description:
      "A curated guide to banking-focused MCP servers—and a starting point for exploring how financial tools can connect to AI workflows.",
    repository: "https://github.com/rajeabhilash/BankMCP",
    tags: ["MCP", "AI tools", "Banking", "Integrations"],
    preview: "tools",
  },
];

export const skillGroups = [
  { label: "AI systems", items: ["LLM apps", "Prompt design", "MCP", "RAG concepts"] },
  { label: "Backend", items: ["Python", "FastAPI", "PostgreSQL", "REST APIs"] },
  { label: "Product & web", items: ["React", "Vite", "JavaScript", "GitHub Pages"] },
];

export const engineeringLogs = [
  {
    date: "FEB 2026",
    role: "AI application engineering",
    organization: "Examenia · project log",
    detail:
      "Connected configurable quiz generation with challenge persistence and instant answer feedback across a React client and FastAPI service.",
    commit: "feat: generate and review learning challenges",
  },
  {
    date: "APR 2026",
    role: "AI tooling exploration",
    organization: "BankMCP · project log",
    detail:
      "Collected banking-focused MCP server references to make the emerging tool-integration landscape easier to explore.",
    commit: "docs: map banking MCP ecosystem",
  },
];

export const promptAnswers = {
  rag: "Retrieval comes before generation: find the most useful source passages, pass them to the model as context, and make the evidence visible. Chunking, relevance, and a clear no-answer path matter as much as the prompt.",
  project:
    "Examenia turns a topic into a configurable multiple-choice challenge, then helps learners review their answers. Its documented stack includes React, FastAPI, PostgreSQL, and an LLM integration.",
  philosophy:
    "A model is one component, not the product. Start with a useful job, give the model clear boundaries, measure failure modes, and make the next step obvious to the person using it.",
};
