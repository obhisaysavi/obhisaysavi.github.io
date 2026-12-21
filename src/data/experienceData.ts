export type ExperienceData = {
  title: string;
  shortLabel: string;
  monogram: string;
  accentBg: string;
  barClassName: string;
  role: string;
  dates: string;
  location: string;
  type?: string;
  description: string;
  tech: string[];
  metrics?: { label: string; value: string }[];
  timelineStart: number;
  timelineEnd: number;
  timelineAlign: "start" | "end";
};

export const experiencesData: ExperienceData[] = [
  {
    title: "797th LLC",
    shortLabel: "797th",
    monogram: "79",
    accentBg: "bg-fuchsia-950 text-fuchsia-200 dark:bg-fuchsia-950 dark:text-fuchsia-200",
    barClassName:
      "border-[#a21caf] bg-[#a21caf] text-white hover:border-[#c026d3] hover:bg-[#c026d3]",
    role: "Junior AI Engineer",
    dates: "Dec 2026 – Present",
    location: "Remote",
    type: "Full-time",
    description: `
      Automation Workflows: Design, build and maintain automation workflows, scripts and AI-assisted tools to improve efficiency and reliability
      AI Integration: Integrate AI models and APIs into existing processes; debug, document and improve automation systems
    `,
    tech: [
      "Automation Workflows",
      "AI-assisted Tools",
      "AI Model Integration",
      "APIs",
      "Debugging & Documentation",
    ],
    metrics: [
      { label: "Focus", value: "Automation" },
      { label: "Domain", value: "AI Tools" },
      { label: "Mode", value: "Remote" },
      { label: "Term", value: "Dec–Present" },
    ],
    timelineStart: 90,
    timelineEnd: 100,
    timelineAlign: "end",
  },
  {
    title: "AirDawgLabs",
    shortLabel: "AirDawg",
    monogram: "AD",
    accentBg: "bg-sky-950 text-sky-200 dark:bg-sky-950 dark:text-sky-200",
    barClassName:
      "border-[#0369a1] bg-[#0369a1] text-white hover:border-[#0284c7] hover:bg-[#0284c7]",
    role: "AI Systems Evaluation Intern",
    dates: "Jul 2026 – Oct 2026",
    location: "Remote",
    type: "Internship",
    description: `
      LLM Benchmarking: Evaluated LLMs and generative AI systems using structured testing frameworks to benchmark reliability, safety, and output quality against defined guidelines
      Evaluation & Docs: Conducted prompt engineering, qualitative reviews, and analytical evaluations of model performance; contributed to validation pipelines and technical documentation
      AI Tooling: Used Cursor Pro and LLM-assisted tooling to accelerate analysis, structured data annotation, and testing
    `,
    tech: [
      "LLM Evaluation",
      "Generative AI",
      "Prompt Engineering",
      "Model Benchmarking",
      "Cursor Pro",
      "Validation Pipelines",
    ],
    metrics: [
      { label: "Focus", value: "LLM Eval" },
      { label: "Domain", value: "GenAI" },
      { label: "Mode", value: "Remote" },
      { label: "Term", value: "Jul–Oct" },
    ],
    timelineStart: 72,
    timelineEnd: 88,
    timelineAlign: "end",
  },
  {
    title: "NeoCortex LLC",
    shortLabel: "NeoCortex",
    monogram: "NC",
    accentBg: "bg-violet-950 text-violet-200 dark:bg-violet-950 dark:text-violet-200",
    barClassName:
      "border-[#6d28d9] bg-[#6d28d9] text-white hover:border-[#7c3aed] hover:bg-[#7c3aed]",
    role: "AI/ML Intern",
    dates: "Apr 2026 – May 2026",
    location: "Remote",
    type: "Internship",
    description: `
      Browser Automation: Contributed to AI-powered Chrome extensions focused on automation and productivity workflows, integrating browser APIs with AI-driven backend systems and REST APIs
      Architecture: Assisted in designing scalable, secure extension architectures for production deployment
      Delivery: Participated in testing, debugging, and deployment workflows in a collaborative remote setting
    `,
    tech: [
      "Chrome Extension APIs",
      "Manifest V3",
      "JavaScript / TypeScript",
      "REST APIs",
      "AI Workflows",
    ],
    metrics: [
      { label: "Platform", value: "MV3" },
      { label: "Stack", value: "TS / REST" },
      { label: "Mode", value: "Remote" },
      { label: "Term", value: "Apr–May" },
    ],
    timelineStart: 60,
    timelineEnd: 70,
    timelineAlign: "end",
  },
  {
    title: "BaseApp",
    shortLabel: "BaseApp",
    monogram: "BA",
    accentBg: "bg-emerald-950 text-emerald-200 dark:bg-emerald-950 dark:text-emerald-200",
    barClassName:
      "border-[#047857] bg-[#047857] text-white hover:border-[#059669] hover:bg-[#059669]",
    role: "AI/ML Intern",
    dates: "Dec 2025 – Feb 2026",
    location: "Remote",
    type: "Internship",
    description: `
      Real-Time V2V Pipeline: Built a real-time Voice-to-Voice (V2V) AI system with sub-second latency, chaining Speech-to-Text, LLM, and Text-to-Speech in one streaming pipeline
      Streaming API: Implemented a WebSocket API for bidirectional audio and text on async FastAPI with Redis sessions and Docker
      Production Hardening: Hardened it for production with authentication, DoS protection, memory optimization, and GPU inference
    `,
    tech: [
      "Python",
      "FastAPI",
      "WebSockets",
      "Redis",
      "Docker",
      "Faster-Whisper",
      "TTS",
      "GPU Inference",
    ],
    metrics: [
      { label: "Latency", value: "<1s V2V" },
      { label: "Transport", value: "WebSocket" },
      { label: "Sessions", value: "Redis" },
      { label: "Runtime", value: "GPU + Docker" },
    ],
    timelineStart: 42,
    timelineEnd: 56,
    timelineAlign: "start",
  },
  {
    title: "Proption Fintech Private Limited",
    shortLabel: "Proption",
    monogram: "PF",
    accentBg: "bg-amber-950 text-amber-200 dark:bg-amber-950 dark:text-amber-200",
    barClassName:
      "border-[#d97706] bg-[#d97706] text-white hover:border-[#f59e0b] hover:bg-[#f59e0b] hover:text-zinc-950",
    role: "AI/ML Intern",
    dates: "Nov 2025 – Feb 2026",
    location: "Remote",
    type: "Internship",
    description: `
      Internal Tooling: Built internal company tools in Go to streamline operations
      Quantitative Algorithms: Designed and implemented financial algorithms, including a Supertrend indicator for NIFTY, to support data-driven decision-making
      Full-Stack & Data: Contributed to backend and frontend development and to data collection/preprocessing that supported algorithm evaluation
    `,
    tech: [
      "Go",
      "Financial Algorithms",
      "NIFTY",
      "Data Preprocessing",
      "Full-Stack Development",
    ],
    metrics: [
      { label: "Language", value: "Go" },
      { label: "Market", value: "NIFTY" },
      { label: "Indicator", value: "Supertrend" },
      { label: "Term", value: "Nov–Feb" },
    ],
    timelineStart: 38,
    timelineEnd: 56,
    timelineAlign: "start",
  },
  {
    title: "TherapyU, BIRAC Cell – Adamas University",
    shortLabel: "TherapyU",
    monogram: "TU",
    accentBg: "bg-rose-950 text-rose-200 dark:bg-rose-950 dark:text-rose-200",
    barClassName:
      "border-[#be123c] bg-[#be123c] text-white hover:border-[#e11d48] hover:bg-[#e11d48]",
    role: "AI/ML Intern",
    dates: "Jan 2025 – Feb 2025",
    location: "West Bengal",
    type: "Internship",
    description: `
      Production AI/ML: Developed production-ready AI/ML algorithms for a web application with UI/UX and development teams
      Data & Optimization: Handled data analysis, preprocessing, and model optimization
    `,
    tech: [
      "Python",
      "AI/ML Algorithms",
      "Model Optimization",
      "Data Analysis",
      "Technical Prototyping",
    ],
    metrics: [
      { label: "Lab", value: "BIRAC Cell" },
      { label: "Location", value: "West Bengal" },
      { label: "Focus", value: "ML Opt" },
      { label: "Term", value: "Jan–Feb" },
    ],
    timelineStart: 0,
    timelineEnd: 10,
    timelineAlign: "start",
  },
];
