import Link from "next/link";
import { projects } from "./projects";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className={diagonal ? "arrow arrow-diagonal" : "arrow"}
    >
      <path d="M4 10h11M10.5 5.5 15 10l-4.5 4.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <Link className="wordmark" href="/" aria-label="Home">
          S<span>R</span>
        </Link>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="contact-link" href="mailto:rajagopalan.shwethaa@gmail.com">
            Let&apos;s talk <Arrow diagonal />
          </a>
        </div>
      </nav>

      <section className="hero shell">
        <div className="hero-kicker">
          <span className="status-dot" />
          Software engineer · Full-stack &amp; AI
        </div>
        <h1>
          I build useful
          <br />
          <em>software</em> with purpose.
        </h1>
        <div className="hero-bottom">
          <p>
            Full-stack applications, scalable backend systems, and AI-powered
            workflows built for real-world problems.
          </p>
          <a className="circle-link" href="#work" aria-label="View selected work">
            <span>View work</span>
            <Arrow />
          </a>
        </div>
      </section>

      <section className="work shell" id="work">
        <div className="section-heading">
          <p>Selected work</p>
          <p>2025—2026</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <Link
              className="project-card"
              href={`/projects/${project.slug}`}
              key={project.slug}
            >
              <div className={`project-preview preview-${project.slug}`}>
                <div className="preview-noise" />
                <div className="preview-frame">
                  <div className="preview-sidebar">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="preview-content">
                    <span className="preview-label">OVERVIEW</span>
                    <strong>{project.title}</strong>
                    <div className="preview-chart">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-meta">
                <div>
                  <span className="project-index">{project.index}</span>
                  <h2>{project.title}</h2>
                </div>
                <p>{project.summary}</p>
                <span className="project-arrow"><Arrow /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="about shell" id="about">
        <p className="about-label">About me</p>
        <div className="about-copy">
          <h2>
            Thoughtful
            <br />
            engineering.
          </h2>
          <p>
            I&apos;m a software engineer with 4+ years of experience building
            scalable full-stack applications, backend services, data workflows,
            and LLM-integrated capabilities. I work across Java and Spring
            Boot, React and TypeScript, Python, event-driven systems, and cloud
            data platforms.
          </p>
          <p>
            At JPMorgan Chase, I build Java microservices, Databricks data
            workflows, and React interfaces for financial teams. Before that
            at Wells Fargo, I worked on lending and collateral platforms,
            event-driven integrations, GraphQL APIs, and LLM-powered document
            workflows. I&apos;m especially interested in agentic AI and
            dependable workflows that make complex work simpler.
          </p>
          <a href="mailto:rajagopalan.shwethaa@gmail.com">
            More about me <Arrow />
          </a>
        </div>
      </section>

      <footer className="footer shell">
        <div className="contact-panel">
          <div className="contact-intro">
            <p className="contact-eyebrow">
              <span className="status-dot" />
              Get in touch
            </p>
            <h2>
              Let&apos;s make
              <br />
              something <em>matter.</em>
            </h2>
            <p className="contact-note">
              Have a thoughtful project or an interesting problem to solve?
              I&apos;d love to hear about it.
            </p>
          </div>
          <div className="contact-options">
            <a
              className="contact-email"
              href="mailto:rajagopalan.shwethaa@gmail.com"
            >
              <span>
                <small>EMAIL ME</small>
                rajagopalan.shwethaa@gmail.com
              </span>
              <Arrow diagonal />
            </a>
            <div className="social-links" aria-label="Social profiles">
              <a
                href="https://www.linkedin.com/in/shwethaarajagopalan/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <Arrow diagonal />
              </a>
              <a
                href="https://github.com/shwethaa-rajagopalan"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <Arrow diagonal />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Shwethaa Rajagopalan</span>
          <span>Built with care.</span>
        </div>
      </footer>
    </main>
  );
}
