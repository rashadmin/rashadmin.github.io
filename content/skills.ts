export interface SkillGroup { number: string; title: string; skills: string[] }

export const skillGroups: SkillGroup[] = [
  { number: "01", title: "AI & LLM Engineering", skills: ["LangGraph", "LangChain & RAG", "Gemini API", "Prompt engineering", "Pydantic", "LangSmith"] },
  { number: "02", title: "Data Science & ML", skills: ["Pandas & NumPy", "Scikit-learn", "EDA & statistics", "K-Means & PCA", "Time-series forecasting", "Plotly & Streamlit"] },
  { number: "03", title: "Data Engineering", skills: ["Apache Airflow", "Docker", "PostgreSQL", "Redis", "SQL & ETL", "Pipeline orchestration"] },
  { number: "04", title: "Software & Full-Stack", skills: ["Python & FastAPI", "REST & SSE", "TypeScript & JavaScript", "React / Next.js", "Git & GitHub", "Tailwind CSS"] }
];
