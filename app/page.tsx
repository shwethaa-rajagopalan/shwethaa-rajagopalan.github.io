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
          Y<span>N</span>
        </Link>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="contact-link" href="mailto:hello@example.com">
            Let&apos;s talk <Arrow diagonal />
          </a>
        </div>
      </nav>

      <section className="hero shell">
        <div className="hero-kicker">
          <span className="status-dot" />
          Independent designer &amp; developer
        </div>
        <h1>
          I build digital
          <br />
          <em>experiences</em> with purpose.
        </h1>
        <div className="hero-bottom">
          <p>
            I turn complex ideas into thoughtful products through design,
            code, and close attention to the details.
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
            Curious by nature,
            <br />
            precise by practice.
          </h2>
          <p>
            I&apos;m a multidisciplinary designer and developer focused on
            creating products that feel clear, useful, and genuinely human.
          </p>
          <a href="mailto:hello@example.com">
            More about me <Arrow />
          </a>
        </div>
      </section>

      <footer className="footer shell">
        <p>Have a project in mind?</p>
        <a href="mailto:hello@example.com">hello@example.com</a>
        <div className="footer-bottom">
          <span>© 2026 Your Name</span>
          <div>
            <a href="#">LinkedIn</a>
            <a href="#">GitHub</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
