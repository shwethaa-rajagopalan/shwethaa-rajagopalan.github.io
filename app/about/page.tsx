import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About & Resume — Shwethaa Rajagopalan",
  description:
    "Experience, skills, certifications, and education for Shwethaa Rajagopalan, software engineer.",
};

const experience = [
  {
    company: "JPMorgan Chase",
    title: "Software Engineer 3",
    dates: "Jan 2026 — Present",
    highlights: [
      "Build Java microservices for balance sheet forecasting workflows and PySpark data pipelines in Databricks supporting 10+ business lines.",
      "Develop React interfaces and a lightweight tool to manually trigger DAG steps during month-end operations.",
      "Work with product and engineering partners to resolve workflow blockers, improve performance, and reduce documentation debt with GenAI.",
    ],
  },
  {
    company: "Wells Fargo",
    title: "Senior Software Engineer",
    dates: "Jan 2025 — Jan 2026",
    highlights: [
      "Authored low-level designs and GraphQL API contracts for a collateral data master platform; drove GraphQL adoption.",
      "Built Kafka-based event-driven integrations and integrated LLM text extraction into document workflows.",
      "Mentored engineers through code reviews and tested API performance with JMeter and BlazeMeter.",
    ],
  },
  {
    company: "Wells Fargo",
    title: "Software Engineer",
    dates: "Aug 2023 — Jan 2025",
    highlights: [
      "Contributed to the Loan Monitoring application and partnered with teams across geographies to deliver releases.",
      "Automated CI/CD pipelines, reducing deployment time from three days to four hours.",
      "Maintained a 90% defect-free rate across 24+ sprints and used Splunk for root-cause analysis.",
    ],
  },
  {
    company: "Wells Fargo",
    title: "Program Associate",
    dates: "Aug 2022 — Aug 2023",
    highlights: [
      "Supported financial applications and CI/CD automation; developed JUnit unit and integration tests.",
      "Refactored legacy code, addressed code smells, and increased test coverage by 15%.",
    ],
  },
  {
    company: "IBM",
    title: "Project Trainee",
    dates: "Jan 2022 — Jun 2022",
    highlights: [
      "Developed Salesforce applications with Lightning Web Components, Aura, Apex, SOQL, and JavaScript.",
      "Connected UI workflows with backend services and supported configuration across multiple environments.",
    ],
  },
];

const skills = [
  ["Full stack", "React, TypeScript, JavaScript, Java 17/21, Python 3"],
  ["AI & agentic systems", "Google ADK, Agentic AI, multi-agent workflows, MCP, LLMs, Databricks GenAI"],
  ["Backend & APIs", "Spring Boot, REST APIs, GraphQL, Kafka, PySpark"],
  ["Data & cloud", "SQL, Azure, AWS, Databricks, Snowflake"],
  ["Databases & tools", "Oracle SQL, GitHub, Jenkins, uCD, Apache JMeter, BlazeMeter, Splunk"],
  ["DevOps & testing", "CI/CD, JUnit, Jenkins, uCD"],
];

const certifications = [
  ["Databricks Certified Generative AI Engineer Associate", "Nov 2026"],
  ["AWS Certified AI Practitioner", "Sep 2026"],
  ["Snowflake SnowPro Associate: Platform", "Jan 2026"],
  ["GitHub Copilot Certified", "Dec 2025"],
  ["Google Cloud Certified — Generative AI Leader", "Jul 2025"],
  ["Azure Data Engineer Associate", "Feb 2025"],
  ["Azure AI Engineer Associate", "Mar 2024"],
  ["Azure Database Administrator Associate", "Jan 2024"],
  ["Azure Developer Associate", "Jul 2023"],
  ["Azure Data Fundamentals", "Feb 2023"],
  ["Certified Associate & Entry Level Python Programmer", "Aug 2022"],
];

export default function AboutPage() {
  return (
    <main className="resume-page">
      <nav className="nav shell" aria-label="Main navigation">
        <Link className="wordmark" href="/" aria-label="Home">
          S<span>R</span>
        </Link>
        <div className="nav-links">
          <Link href="/#work">Work</Link>
          <span aria-current="page">About &amp; Resume</span>
          <a className="contact-link" href="mailto:rajagopalan.shwethaa@gmail.com">
            Get in touch
          </a>
        </div>
      </nav>

      <header className="resume-header shell">
        <p className="resume-kicker">
          <span className="status-dot" />
          About me · Resume
        </p>
        <h1>
          Shwethaa
          <br />
          <em>Rajagopalan.</em>
        </h1>
        <div className="resume-summary">
          <p>
            Software engineer with 4+ years of experience building scalable
            full-stack applications, backend services, data workflows, and
            LLM-integrated capabilities. I work across enterprise systems,
            event-driven architectures, cloud data platforms, and AI-powered
            products.
          </p>
          <div className="resume-links">
            <a href="mailto:rajagopalan.shwethaa@gmail.com">
              rajagopalan.shwethaa@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/shwethaarajagopalan/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/shwethaa-rajagopalan"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://medium.com/@shwethaarajagopalan"
              target="_blank"
              rel="noreferrer"
            >
              Medium ↗
            </a>
          </div>
        </div>
      </header>

      <section className="resume-section shell">
        <div className="resume-section-heading">
          <span>01</span>
          <h2>Experience</h2>
        </div>
        <div className="resume-section-content">
          {experience.map((job) => (
            <article className="experience-entry" key={`${job.company}-${job.title}`}>
              <div className="experience-meta">
                <h3>{job.title}</h3>
                <p>{job.company}</p>
                <span>{job.dates}</span>
              </div>
              <ul>
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-section shell">
        <div className="resume-section-heading">
          <span>02</span>
          <h2>Skills</h2>
        </div>
        <div className="resume-section-content">
          <div className="resume-skills">
            {skills.map(([category, items]) => (
              <div className="resume-skill" key={category}>
                <h3>{category}</h3>
                <p>{items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="resume-section shell">
        <div className="resume-section-heading">
          <span>03</span>
          <h2>Certifications</h2>
        </div>
        <div className="resume-section-content">
          <ul className="certification-list">
            {certifications.map(([name, date]) => (
              <li key={name}>
                <span>{name}</span>
                <time>{date}</time>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="resume-section shell">
        <div className="resume-section-heading">
          <span>04</span>
          <h2>Education</h2>
        </div>
        <div className="resume-section-content education-list">
          <article>
            <div>
              <h3>M.Tech, Software Engineering</h3>
              <p>Full-stack engineering specialization</p>
            </div>
            <div>
              <strong>BITS Pilani — WILP</strong>
              <time>Aug 2024 — Jun 2026</time>
            </div>
          </article>
          <article>
            <div>
              <h3>B.E., Electrical and Electronics Engineering</h3>
            </div>
            <div>
              <strong>Ramaiah Institute of Technology</strong>
              <time>Aug 2018 — Jun 2022</time>
            </div>
          </article>
        </div>
      </section>

      <section className="resume-extras shell">
        <article>
          <p>05 / Projects &amp; publications</p>
          <h2>Building with AI.</h2>
          <ul>
            <li>
              <strong>Lendly:</strong> Built a Google ADK and LLM-powered agent
              system to automate loan application workflows for a Kaggle
              capstone project.
            </li>
            <li>
              <strong>GovAssist.AI:</strong> Explored multimodal agent
              workflows that turn natural-language requests into guided
              application processes.
            </li>
            <li>
              Co-authored research on epileptic seizure classification using
              transformation techniques and machine learning classifiers.
            </li>
            <li>
              Presented research on eye-state detection from EEG signals at
              the 2022 IEEE MysuruCon conference.
            </li>
          </ul>
        </article>
        <article>
          <p>06 / Selected contributions</p>
          <h2>Sharing what I learn.</h2>
          <ul>
            <li>
              Delivered an internal technical talk on AI agent architectures,
              reliability frameworks, and dependable systems.
            </li>
            <li>
              Served as a technical judge at JPMorgan Chase Code for Good,
              reviewing solutions from 220+ students.
            </li>
            <li>
              Presented an application architecture and business impact at a
              Wells Fargo line-of-business expo.
            </li>
            <li>
              Wrote about GraphQL and REST architecture trade-offs on{" "}
              <a
                href="https://medium.com/@shwethaarajagopalan"
                target="_blank"
                rel="noreferrer"
              >
                Medium ↗
              </a>
              .
            </li>
          </ul>
        </article>
        <article>
          <p>07 / Recognition</p>
          <h2>Recognized for impact.</h2>
          <ul>
            <li>
              Recognized at JPMorgan Chase for facilitating team execution,
              timely delivery, and cross-functional leadership.
            </li>
            <li>
              Two-time Manager Spotlight Award recipient at Wells Fargo.
            </li>
          </ul>
        </article>
      </section>

      <footer className="resume-footer shell">
        <Link href="/">← Back to portfolio</Link>
        <a href="mailto:rajagopalan.shwethaa@gmail.com">Get in touch ↗</a>
      </footer>
    </main>
  );
}
