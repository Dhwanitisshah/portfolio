/** Status drives the badge colours in `ProjectCard`. */
export type ProjectStatus =
  | "Production-ready"
  | "Deployed"
  | "Working prototype"
  | "In Progress"
  | "Research Paper in Progress";

export type Project = {
  slug: string;
  title: string;
  /** Short context line shown top-right of the card. */
  role: string;
  stack: string[];
  description: string;
  highlights: string[];
  github: string;
  /** `null` when there is nothing deployed to link to. */
  demo: string | null;
  /** Short caveat shown beside the demo link, e.g. a slow cold start. */
  demoNote?: string;
  /** Preview in `public/assets`; the card renders without one if absent. */
  image?: string | null;
  status: ProjectStatus;
};

/** Smaller builds, shown as a compact grid under the featured projects. */
export type MoreProject = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  github: string;
  demo: string | null;
  image?: string | null;
};

/**
 * Featured projects, strongest first. Every number here comes from the
 * project's own README; update both together.
 */
export const PROJECTS: Project[] = [
  {
    slug: "ledgerline",
    title: "Ledgerline — Idempotent Payments Backend",
    role: "Backend Engineer",
    stack: ["FastAPI", "PostgreSQL 16", "Alembic", "Docker", "pytest", "GitHub Actions"],
    description:
      "Payments backend where a retried charge happens exactly once. Money lives in an append-only double-entry ledger: integer minor units, balances always derived with a SQL SUM, never stored.",
    highlights: [
      "Idempotency keys plus database-level locking; the preserved naive path still double-charges, with a test proving it",
      "Transactional outbox, idempotent webhooks, and a reconciler that recovers charges stranded mid-crash against the processor's books",
      "210 tests against real Postgres; a replayed charge is served 3.4× faster than the original in a 300-flow load test",
    ],
    github: "https://github.com/Dhwanitisshah/ledgerline",
    demo: null,
    status: "Production-ready",
    image: "/assets/ledgerline-preview.jpg",
  },
  {
    slug: "setu",
    title: "Setu — DPDP-Focused Clinic Triage Companion",
    role: "Lead Developer",
    stack: ["Next.js 15", "TypeScript", "Supabase", "Groq LLM"],
    description:
      "Multi-tenant triage app for India's small clinics. Applies the clinical NEWS2 scoring standard through a deterministic rules engine. An async AI summary layer is built but switched off for real patient data.",
    highlights: [
      "Patient data rights built in — consent withdrawal, two-step erasure, data export, audit-log tombstones",
      "Real-time patient queue, plus single-use doctor share links whose tokens are stored only as SHA-256 hashes",
      "Vitest suite plus a 32-check RLS isolation script run against real signed-in sessions",
    ],
    github: "https://github.com/Dhwanitisshah/setu-triage",
    demo: null,
    status: "Working prototype",
    image: "/assets/setu-preview.jpg",
  },
  {
    slug: "satark",
    title: "Satark — AI Scam Checker for India",
    role: "ForgeHacks 2026 · AI + Cybersecurity",
    stack: ["Python", "FastAPI", "Groq", "Gemini", "PWA", "pytest"],
    description:
      "Paste a suspicious SMS or WhatsApp message, or upload a screenshot, and get a verdict, the red flags highlighted, and what to do next — in English, Hindi or Marathi.",
    highlights: [
      "A ~20-pattern rule engine (look-alike bank domains, punycode, UPI-ID checks) fused with an LLM that can raise risk but never argue away hard evidence",
      "On a 63-message labelled set: 43/43 scams caught, including 8/8 keyword-free scams, with 0/20 false alarms",
      "Groq → Gemini fallback with time budgets and caching: 1.05 s median live text check; installable PWA with an Android share target",
    ],
    github: "https://github.com/Dhwanitisshah/satark",
    demo: "https://satark-1tnt.onrender.com",
    demoNote: "may take ~30s to wake up",
    status: "Deployed",
    image: "/assets/satark-preview.jpg",
  },
  {
    slug: "cv-interpretability",
    title: "CV Interpretability — MobileNetV3 + Grad-CAM on CIFAR-10",
    role: "ML Researcher",
    stack: ["PyTorch", "Grad-CAM", "LIME", "SciPy", "Python"],
    description:
      "Research-grade computer vision interpretability study across four MobileNetV3-Small variants. Implements custom Grad-CAM with rigorous faithfulness metrics and statistical equivalence testing.",
    highlights: [
      "Key finding: fine-tuned model is accuracy-robust yet explanation-unstable — a previously unreported accuracy/faithfulness dissociation",
      "TOST equivalence testing confirms SE ablation null across all three faithfulness metrics (d=0.03–0.12)",
      "Bitwise reproducible: 57,600 drift values identical across two independent runs",
    ],
    github:
      "https://github.com/Dhwanitisshah/Interpreting-MobileNetV3-Small-on-CIFAR-10",
    demo: null,
    status: "Research Paper in Progress",
    image: "/assets/cv-preview.jpg",
  },
  {
    slug: "agriopt",
    title: "AgriOpt — Multi-Objective Crop Planning",
    role: "ML & Optimisation",
    stack: ["Python", "scikit-learn", "XGBoost", "NSGA-II", "Linear Programming", "Streamlit"],
    description:
      "Decision-support tool that plans crop allocation across 8 Maharashtra crops, trading off profit, water, fertiliser and food security instead of optimising one number.",
    highlights: [
      "At current water, the recommended plan earns 51.6% more profit with 35.7% less water than the current crop mix",
      "NSGA-II Pareto fronts cross-checked against an exact LP optimum; conformal yield intervals reach 94.1% coverage at 90% nominal",
      "Evaluated honestly with Diebold-Mariano tests and a 2016–2019 backtest — including where the models don't beat naive baselines",
    ],
    github: "https://github.com/Dhwanitisshah/agriopt",
    demo: "https://agriopt-bmuud9kclfctcmxrb3abce.streamlit.app",
    status: "Deployed",
    image: "/assets/agriopt-preview.jpg",
  },
];

export const MORE_PROJECTS: MoreProject[] = [
  {
    slug: "repo-pulse",
    title: "repo-pulse",
    summary:
      "Real-time GitHub analytics: concurrent Go pollers feed Redis Streams, Python consumer groups roll up the events, and a React dashboard updates live over WebSockets.",
    stack: ["Go", "Python", "Redis Streams", "React"],
    github: "https://github.com/Dhwanitisshah/repo-pulse",
    demo: null,
    image: "/assets/repo-pulse-preview.jpg",
  },
  {
    slug: "stanza",
    title: "Stanza",
    summary:
      "Turns your own poem into an animated typographic poster and Instagram-ready reel, paced by its syllables and stresses. The AI interprets the poem but never writes a word.",
    stack: ["Next.js", "TypeScript", "Canvas 2D", "Gemini"],
    github: "https://github.com/Dhwanitisshah/stanza",
    demo: "https://stanza-tau.vercel.app",
    image: "/assets/stanza-preview.jpg",
  },
  {
    slug: "arch-observatory",
    title: "Architecture Observatory",
    summary:
      "Turns any public Python repo into an architectural health report — import cycles, god classes, complexity hotspots — on an interactive graph. Found a 17-module cycle in Flask.",
    stack: ["Python", "NetworkX", "D3.js", "LLM API"],
    github: "https://github.com/Dhwanitisshah/Arch-Observatory",
    demo: null,
    image: "/assets/arch-observatory-preview.jpg",
  },
  {
    slug: "judge-mirror",
    title: "Judge Mirror",
    summary:
      "Scores a hackathon submission against each judging criterion and marks up the evidence in a red-pen UI. Every quote is verified against your text; hardened against prompt injection.",
    stack: ["Next.js", "TypeScript", "Gemini", "Zod"],
    github: "https://github.com/Dhwanitisshah/judge-mirror",
    demo: null,
    image: "/assets/judge-mirror-preview.jpg",
  },
  {
    slug: "voc",
    title: "VoC Marketing Intelligence",
    summary:
      "Voice-of-customer NLP on 34,659 Amazon reviews: transformer sentiment beats a VADER baseline (macro-F1 0.51 vs 0.42), with BERTopic themes and a 191-test suite.",
    stack: ["Python", "Transformers", "BERTopic", "Streamlit"],
    github: "https://github.com/Dhwanitisshah/voc-marketing-intelligence",
    demo: null,
    image: "/assets/voc-preview.jpg",
  },
  {
    slug: "fake-news-detector",
    title: "Fake News Detector",
    summary:
      "REAL/FAKE news classifier with LIME word-level explanations and an independent source-credibility check. Benchmarks TF-IDF, BiLSTM and DistilBERT on one pipeline.",
    stack: ["Python", "DistilBERT", "LIME", "Streamlit"],
    github: "https://github.com/Dhwanitisshah/FAKE-NEWS-DETECTOR",
    demo: "https://fake-news-detector.streamlit.app",
    image: "/assets/fakenews-preview.jpg",
  },
];
