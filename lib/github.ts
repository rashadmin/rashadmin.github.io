export type ShowcaseRepo = { name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number; updated_at: string };

export const fallbackRepos: ShowcaseRepo[] = [
  { name: "medic_ai_agent", description: "AI first-aid and emergency guidance agent", html_url: "https://github.com/rashadmin/medic_ai_agent", language: "Python", stargazers_count: 0, updated_at: "2026-04-06" },
  { name: "git-agent", description: "GitHub workflow and agent orchestration tooling", html_url: "https://github.com/rashadmin/git-agent", language: "Python", stargazers_count: 0, updated_at: "2026-01-01" },
  { name: "ny-taxi-workflow-orchestration", description: "Airflow and PostgreSQL data pipeline", html_url: "https://github.com/rashadmin/ny-taxi-workflow-orchestration", language: "Python", stargazers_count: 0, updated_at: "2025-01-01" }
];

export async function getShowcaseRepos(): Promise<ShowcaseRepo[]> {
  try {
    const headers: HeadersInit = { Accept: "application/vnd.github+json", "User-Agent": "rashadmin-portfolio" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const response = await fetch("https://api.github.com/users/rashadmin/repos?per_page=100&sort=updated", { headers, next: { revalidate: 604800 } });
    if (!response.ok) return fallbackRepos;
    const repos = await response.json() as ShowcaseRepo[];
    const showcase = repos.filter((repo) => !repo.name.endsWith(".github.io") && !/template|test|sample/i.test(repo.name)).slice(0, 6);
    return showcase.length ? showcase : fallbackRepos;
  } catch { return fallbackRepos; }
}
