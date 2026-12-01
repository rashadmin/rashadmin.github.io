import Link from "next/link";
import ThemeToggle from "../components/theme-toggle";
import { profile } from "../content/profile";
import { projects } from "../content/projects";
import { skillGroups } from "../content/skills";
import { certifications, timeline } from "../content/timeline";
import { getShowcaseRepos } from "../lib/github";

export default async function Home() {
  const repos = await getShowcaseRepos();
  const featured = projects.find((project) => project.type === "featured")!;
  const cards = projects.filter((project) => project.type === "card");

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header">
        <nav className="nav shell" aria-label="Primary navigation">
          <Link className="brand" href="#top" aria-label="Ameen Abdulrasheed home"><span className="brand-mark">AA</span><span>Ameen Abdulrasheed</span></Link>
          <div className="nav-links"><a href="#work">Work</a><a href="#skills">Skills</a><a href="#about">About</a><ThemeToggle /><a className="nav-resume" href="/Ameen_Abdulrasheed_Resume.txt" download>Download résumé</a></div>
        </nav>
      </header>

      <main id="main">
        <section className="hero shell" id="top" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow"><span className="status-dot" aria-hidden="true" /> Available for engineering opportunities</p>
            <h1 id="hero-title">I build intelligent systems <em>that work end-to-end.</em></h1>
            <p className="hero-lede">{profile.summary}</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a><a className="button button-secondary" href={`mailto:${profile.email}`}>Let&apos;s talk</a></div>
            <dl className="hero-facts"><div><dt>39</dt><dd>Public repositories</dd></div><div><dt>4.43</dt><dd>B.Eng. CGPA / 5.00</dd></div><div><dt>2025</dt><dd>Engineering graduate</dd></div></dl>
          </div>
          <aside className="hero-panel" aria-label="Current role"><div className="panel-grid" /><p className="panel-label">Current focus</p><h2>Agentic AI &amp;<br />emergency systems</h2><div className="system-stack"><span>LangGraph</span><span>FastAPI</span><span>WhatsApp</span><span>Redis</span><span>LangSmith</span></div><div className="panel-footer"><span>{profile.currentRole}</span><strong>{profile.currentCompany}</strong></div></aside>
        </section>

        <div className="ticker" aria-label="Core disciplines"><div><span>Agentic AI</span><b>✦</b><span>Data Science</span><b>✦</b><span>Data Engineering</span><b>✦</b><span>Python</span><b>✦</b><span>FastAPI</span><b>✦</b><span>PostgreSQL</span></div></div>

        <section className="section shell" id="work" aria-labelledby="work-title">
          <div className="section-heading"><p className="kicker">01 / Selected work</p><h2 id="work-title">Systems built for<br /><em>real-world use.</em></h2></div>
          <article className="featured-project">
            <div className="project-visual medic-visual" aria-label="Illustration of an emergency guidance chat">
              <div className="phone-frame" aria-hidden="true"><div className="chat-bubble">What happened?</div><div className="chat-bubble user">Someone collapsed</div><div className="chat-bubble">Check for breathing. Call emergency help.</div><div className="chat-actions"><span>Guidance</span><span>Hospital</span></div></div>
            </div>
            <div className="project-copy"><p className="project-number">01 — {featured.category}</p><h3>{featured.title}</h3><p className="project-summary">{featured.summary}</p><ul>{featured.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="tag-row">{featured.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="text-link" href={featured.href} target="_blank" rel="noreferrer">View agent repository <span aria-hidden="true">↗</span></a></div>
          </article>
          <div className="project-grid">{cards.map((project) => <article className="project-card" key={project.title}><p className="project-number">{project.number} — {project.category}</p><h3>{project.title}</h3><p>{project.summary}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="text-link" href={project.href} target="_blank" rel="noreferrer">View repository <span aria-hidden="true">↗</span></a></article>)}</div>
        </section>

        <section className="repo-section section shell" aria-labelledby="repos-title">
          <div className="section-heading"><p className="kicker">Live showcase</p><h2 id="repos-title">Recently updated<br /><em>repositories.</em></h2></div>
          <div className="repo-grid">{repos.map((repo) => <article className="repo-card" key={repo.name}><p className="repo-language">{repo.language ?? "Repository"}</p><h3>{repo.name}</h3><p>{repo.description ?? "Public software project"}</p><a className="text-link" href={repo.html_url} target="_blank" rel="noreferrer">View on GitHub <span aria-hidden="true">↗</span></a></article>)}</div>
        </section>

        <section className="section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="shell"><div className="section-heading"><p className="kicker">02 / Capability</p><h2 id="skills-title">Technical range,<br /><em>built hands-on.</em></h2></div><div className="skills-grid">{skillGroups.map((group) => <article className="skill-card" key={group.title}><p>{group.number}</p><h3>{group.title}</h3><ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></article>)}</div></div>
        </section>

        <section className="section shell" id="about" aria-labelledby="about-title">
          <div className="section-heading"><p className="kicker">03 / Background</p><h2 id="about-title">Engineering depth,<br /><em>community impact.</em></h2></div>
          <div className="about-grid">
            <article className="about-lead"><p>I’m an Electrical &amp; Electronics Engineering graduate who builds across the technical stack — with hands-on strengths in AI/agentic systems, data science, and data engineering.</p><p>I’m most effective when a project crosses boundaries: architecture, implementation, data, deployment, and the human experience around the product.</p><a className="text-link" href="/Ameen_Abdulrasheed_Resume.txt" download>Download the full résumé <span aria-hidden="true">↓</span></a></article>
            <aside className="timeline" aria-label="Education and leadership timeline">{timeline.map((item) => <div className="timeline-item" key={item.title}><time>{item.date}</time><div><h3>{item.title}</h3><p>{item.detail}</p></div></div>)}</aside>
          </div>
          <div className="certifications"><p>Certifications &amp; recognition</p><div>{certifications.map((item) => <span key={item}>{item}</span>)}</div></div>
        </section>

        <section className="contact-section" aria-labelledby="contact-title"><div className="shell contact-inner"><p className="kicker">04 / Start a conversation</p><h2 id="contact-title">Have a difficult problem?<br /><em>Let’s engineer it.</em></h2><div className="contact-actions"><a className="button button-primary" href={`mailto:${profile.email}`}>{profile.email} <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></div></div></section>
      </main>

      <footer className="footer"><div className="shell"><p>© {new Date().getFullYear()} {profile.name}</p><a href="#top">Back to top ↑</a></div></footer>
    </>
  );
}
