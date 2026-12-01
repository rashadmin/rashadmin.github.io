export interface Project {
  number: string; category: string; title: string; summary: string;
  details: string[]; tags: string[]; href: string; type: "featured" | "card";
}

export const projects: Project[] = [
  { number: "01", category: "AI / Emergency response", title: "MedicAI & Opifer", summary: "An independently designed WhatsApp-first emergency platform that guides bystanders through medical emergencies and coordinates pre-alerts to nearby hospitals.", details: ["FastAPI, LangGraph, SSE streaming, and async multi-agent coordination", "WhatsApp Cloud API, interactive flows, and Foursquare Places search", "LangSmith tracing for routing, observability, and production debugging"], tags: ["LangGraph", "FastAPI", "Redis", "LangSmith"], href: "https://github.com/rashadmin/medic_ai_agent", type: "featured" },
  { number: "02", category: "Data engineering", title: "NY Taxi Workflow", summary: "Automated recurring NYC taxi ingestion with Airflow DAGs and a containerized PostgreSQL instance.", details: [], tags: ["Airflow", "Docker", "PostgreSQL"], href: "https://github.com/rashadmin/ny-taxi-workflow-orchestration", type: "card" },
  { number: "03", category: "Data science", title: "Sales Transaction Clustering", summary: "Customer segmentation with scaling, PCA, K-Means, and interactive Dash and Streamlit applications.", details: [], tags: ["Python", "Scikit-learn", "Plotly"], href: "https://github.com/rashadmin/Weekly-Sales-Transaction-Clustering", type: "card" },
  { number: "04", category: "Hospital frontend", title: "GuardianVital", summary: "Hospital-side operator interface for coordination workflows, built with Next.js and AI-assisted UI development.", details: [], tags: ["Next.js", "TypeScript", "Tailwind"], href: "https://github.com/rashadmin/GuardianVital", type: "card" },
  { number: "05", category: "Developer tooling", title: "Git Agent", summary: "GitHub workflow tooling combining agent orchestration, PostgreSQL, Redis queues, and API integrations.", details: [], tags: ["Python", "LangGraph", "Redis"], href: "https://github.com/rashadmin/git-agent", type: "card" }
];
