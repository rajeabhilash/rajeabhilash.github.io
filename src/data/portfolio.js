export const profile = {
  name: "Raje Abhilash",
  title: "AI & Full-Stack Software Engineer",
  email: "rajeabhilashmohite@gmail.com",
  github: "https://github.com/rajeabhilash",
  resume: "/raje-abhilash-resume.txt",
  location: "Pune, India",
};

export const zones = [
  { label: "Spawn", short: "HOME", coordinate: "00" },
  { label: "Career", short: "CAREER", coordinate: "01" },
  { label: "Projects", short: "PROJECTS", coordinate: "02" },
  { label: "Toolkit", short: "TOOLKIT", coordinate: "03" },
  { label: "Impact", short: "IMPACT", coordinate: "04" },
];

export const highlights = [
  { value: "4+", label: "years building software" },
  { value: "5K+", label: "Aahar app downloads" },
  { value: "99.9%", label: "platform uptime" },
];

export const experience = [
  {
    role: "Lead Software Engineer",
    organization: "Persistent Systems",
    location: "Pune",
    period: "DEC 2021 — PRESENT",
    detail:
      "Led development of a banking platform and microservices used by thousands of concurrent customers.",
    metrics: [
      { value: "40%", label: "higher onboarding" },
      { value: "35%", label: "revenue growth" },
      { value: "7K+", label: "concurrent users" },
      { value: "99.9%", label: "uptime" },
    ],
    skills: ["Python", "Django", "React", "Docker", "Kubernetes"],
  },
  {
    role: "Co-Founder & Technical Lead",
    organization: "Vashishtha Enterprise",
    location: "Jalna",
    period: "OCT 2020 — DEC 2021",
    detail:
      "Co-founded Aahar, an AI-powered food and wellness product with personalized recommendations.",
    metrics: [
      { value: "5K+", label: "app downloads" },
      { value: "94%", label: "user retention" },
      { value: "1M+", label: "daily predictions" },
    ],
    skills: ["Python", "Django", "React", "PostgreSQL", "Machine learning"],
  },
];

export const projects = [
  {
    number: "01",
    name: "Aahar",
    category: "AI / HEALTH TECH",
    year: "2020—21",
    description:
      "Personalized food discovery shaped around health profiles, dietary goals, and machine-learning recommendations.",
    repository: "https://aahar.app",
    linkLabel: "Visit Aahar",
    tags: ["Python", "Django", "React", "Machine learning"],
    metrics: [
      { value: "5K+", label: "downloads" },
      { value: "94%", label: "retention" },
    ],
    flow: ["Health profile", "Recommendation", "Food discovery"],
  },
  {
    number: "02",
    name: "Examenia",
    category: "AI / LEARNING",
    year: "2023—24",
    description:
      "Turns a topic into a focused learning challenge with configurable questions and immediate answer feedback.",
    repository: "https://github.com/rajeabhilash/Examenia",
    linkLabel: "View source",
    tags: ["FastAPI", "LLMs", "PostgreSQL", "React"],
    metrics: [
      { value: "01", label: "topic to quiz" },
      { value: "API", label: "challenge flow" },
    ],
    flow: ["Choose a topic", "Generate a quiz", "Review answers"],
  },
  {
    number: "03",
    name: "BankMCP",
    category: "AI / TOOLING",
    year: "2026",
    description:
      "A curated guide to banking-focused Model Context Protocol servers and the tool landscape around them.",
    repository: "https://github.com/rajeabhilash/BankMCP",
    linkLabel: "View source",
    tags: ["MCP", "AI tools", "Banking", "Integrations"],
    metrics: [
      { value: "MCP", label: "tool protocol" },
      { value: "Open", label: "directory" },
    ],
    flow: ["Discover tools", "Inspect servers", "Connect workflows"],
  },
  {
    number: "04",
    name: "Bhatkanti",
    category: "FULL STACK / TRAVEL",
    year: "2025",
    description:
      "Trip planning with participant management, shared packing lists, and live checklist status.",
    repository: null,
    linkLabel: null,
    tags: ["Django REST", "React", "PostgreSQL"],
    metrics: [
      { value: "Live", label: "trip status" },
      { value: "Shared", label: "packing lists" },
    ],
    flow: ["Plan together", "Pack with notes", "Track progress"],
  },
  {
    number: "05",
    name: "Kruti",
    category: "AI / SMART HOME",
    year: "IN PROGRESS",
    description:
      "An early smart-home automation concept exploring natural-language control and connected devices.",
    repository: null,
    linkLabel: null,
    tags: ["Python", "LLMs", "Home automation"],
    metrics: [
      { value: "MVP", label: "in progress" },
      { value: "AI", label: "home control" },
    ],
    flow: ["Understand intent", "Plan an action", "Control devices"],
  },
  {
    number: "06",
    name: "Streak",
    category: "IOT / HARDWARE",
    year: "2019—20",
    description:
      "A wearable-driven human–machine interface concept with real-time sensor input and gesture recognition.",
    repository: null,
    linkLabel: null,
    tags: ["Python", "PyQt", "IoT", "Wearables"],
    metrics: [
      { value: "HMI", label: "interaction" },
      { value: "Patent", label: "contributor" },
    ],
    flow: ["Sense motion", "Read gestures", "Control a device"],
  },
];

export const skillGroups = [
  {
    label: "AI & intelligent systems",
    color: "violet",
    items: ["LLM applications", "RAG", "MCP", "A2A", "LangChain", "CrewAI", "ML / CV"],
  },
  {
    label: "Backend & data",
    color: "lime",
    items: ["Python", "Django / DRF", "FastAPI", "Node.js", "PostgreSQL", "Redis", "GraphQL"],
  },
  {
    label: "Product, cloud & delivery",
    color: "cyan",
    items: ["React", "TypeScript", "AWS", "GCP", "Docker", "Kubernetes", "CI / CD"],
  },
];

export const education = [
  {
    qualification: "Bachelor of Computer Engineering",
    institution: "Rajarshi Shahu College of Engineering, Pune",
    period: "2017 — 2020",
    result: "CGPA 7.64 / 10",
  },
  {
    qualification: "Diploma, Computer Science & Engineering",
    institution: "MSS'S College of Technical Education, Jalna",
    period: "2014 — 2017",
    result: "79.23 percentile",
  },
];

export const recognitions = [
  "Bravo Team Award · FY22",
  "Top Talent Award · FY23",
  "NNSC Ethical Hacking Fest · Winner",
  "Aryabhatta Technical Challenge · Winner",
  "Patent contributor · Streak wearable HMI",
];
