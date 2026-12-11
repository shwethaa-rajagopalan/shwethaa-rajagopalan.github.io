import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="detail-page">
      <nav className="nav shell" aria-label="Main navigation">
        <Link className="wordmark" href="/" aria-label="Home">
          S<span>R</span>
        </Link>
        <Link className="back-link" href="/#work">
          <span>←</span> All work
        </Link>
      </nav>

      <article>
        <header className="case-header shell">
          <p className="case-index">Project {project.index}</p>
          <h1>{project.title}</h1>
          <p className="case-summary">{project.description}</p>
          <div className="case-facts">
            <div>
              <span>Role</span>
              <p>{project.role}</p>
            </div>
            <div>
              <span>Year</span>
              <p>{project.year}</p>
            </div>
            <div>
              <span>Services</span>
              <p>{project.tags.join(", ")}</p>
            </div>
          </div>
        </header>

        <div className={`case-visual shell preview-${project.slug}`}>
          <div className="preview-frame large">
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

        <section className="case-story shell">
          <div>
            <p>01 / Challenge</p>
            <h2>{project.challenge}</h2>
          </div>
          <div>
            <p>02 / Approach</p>
            <h2>{project.solution}</h2>
          </div>
          <div>
            <p>03 / Outcome</p>
            <h2>{project.outcome}</h2>
          </div>
        </section>
      </article>

      <Link className="next-project shell" href={`/projects/${nextProject.slug}`}>
        <span>Next project</span>
        <strong>{nextProject.title}</strong>
        <b>→</b>
      </Link>
    </main>
  );
}
