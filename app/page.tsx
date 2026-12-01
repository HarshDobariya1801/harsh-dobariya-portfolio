/* eslint-disable @next/next/no-html-link-for-pages -- Native navigation avoids Vinext's production next/link runtime crash. */
import CopyEmail from "./CopyEmail";
import CountUp from "./CountUp";
import HeroCollaborationPreview from "./HeroCollaborationPreview";
import ScrollMotion from "./ScrollMotion";
import SiteHeader from "./SiteHeader";
import { education, experience, profile, projects, toolGroups } from "./portfolio-data";

const ninja = experience.find((item) => item.id === "ninja-technolabs")!;
const otherExperience = experience.filter((item) => item.id !== "ninja-technolabs");

function SectionHeading({ eyebrow, title, intro, id }: { eyebrow: string; title: string; intro: string; id: string }) {
  return (
    <header className="section-heading" data-reveal>
      <p>{eyebrow}</p>
      <div>
        <h2 id={id}>{title}</h2>
        <p>{intro}</p>
      </div>
    </header>
  );
}

function ArchitectureThumbnail({ kind }: { kind: "kv" | "collaboration" }) {
  if (kind === "kv") {
    return (
      <div className="project-architecture project-architecture-kv" role="img" aria-label="TCP clients send commands through a worker pool to in-memory state and an append-only file">
        <span>Clients</span><i /><span>TCP</span><i /><span>Workers</span><i /><span>Memory</span>
        <b>AOF<br />recovery</b>
      </div>
    );
  }

  return (
    <div className="project-architecture project-architecture-collab" role="img" aria-label="Two browser sessions synchronize through WebSockets and Redis, with PostgreSQL persistence">
      <span>Browser A</span><i /><span>WebSocket</span><i /><span>Redis</span><i /><span>Browser B</span>
      <b>PostgreSQL<br />durable state</b>
    </div>
  );
}

function EvidenceStrip() {
  return (
    <section className="evidence-strip section-shell" aria-labelledby="evidence-title">
      <div className="evidence-heading">
        <p>Selected evidence</p>
        <h2 id="evidence-title">Three records of the work.</h2>
      </div>
      <div className="evidence-list">
        <a href="#ninja-work">
          <span>01 / Production</span>
          <strong>Billing workflow migration</strong>
          <p>Transactional updates for related invoice records in a React, Node.js, and MySQL system.</p>
          <i>View experience ↓</i>
        </a>
        <a href="/work/real-time-collaborative-workspace">
          <span>02 / Project</span>
          <strong>Real-time collaboration</strong>
          <p>Two editable browser sessions connected through WebSockets, Redis Pub/Sub, and PostgreSQL.</p>
          <i>Open project ↗</i>
        </a>
        <a href="/work/concurrent-cpp-key-value-store">
          <span>03 / Project</span>
          <strong>Concurrent C++ store</strong>
          <p>TCP command handling with bounded workers, TTL, LRU, and append-only recovery.</p>
          <i>Open project ↗</i>
        </a>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="home-section experience-section" id="experience" data-nav-section aria-labelledby="experience-title">
      <div className="section-shell">
        <SectionHeading eyebrow="01 / Experience" title="Work measured by what changed." intro="Production engineering across billing, product operations, data migration, and delivery pipelines." id="experience-title" />
        <article className="featured-experience" id="ninja-work" data-reveal>
          <div className="experience-title-block">
            <p>Featured record</p>
            <h3>Making invoice updates reliable during a billing migration.</h3>
            <dl>
              <div><dt>Company</dt><dd>{ninja.company}</dd></div>
              <div><dt>Role</dt><dd>{ninja.role}</dd></div>
              <div><dt>Period</dt><dd>{ninja.period}</dd></div>
              <div><dt>Location</dt><dd>{ninja.location}</dd></div>
            </dl>
          </div>
          <div className="experience-narrative">
            <p className="lead">A fragmented legacy workflow moved into one relational system, with explicit API contracts and transactional updates protecting related records.</p>
            <div className="billing-flow" role="img" aria-label="Invoice change moves through React, a Node.js API, a MySQL transaction, and related billing records">
              <span>React form</span><i /><span>Node.js API</span><i /><span>MySQL transaction</span><i /><span>Related records</span>
            </div>
            <details className="experience-details">
              <summary>Implementation details</summary>
              <ul>{ninja.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </details>
          </div>
          <div className="experience-outcomes" aria-label="Reported portfolio outcomes">
            {ninja.metrics.filter((metric) => "featured" in metric && metric.featured).map((metric) => (
              <div key={metric.label}><strong><CountUp value={metric.value} /></strong><span>{metric.label}</span></div>
            ))}
            <p>Reported figures preserved from the existing portfolio. Measurement notes are not included in this repository.</p>
          </div>
        </article>
        <div className="experience-index" aria-label="Additional professional experience">
          {otherExperience.map((item, index) => (
            <article className="experience-row" key={item.id} data-reveal>
              <span>{String(index + 2).padStart(2, "0")}</span>
              <div className="experience-row-title"><h3>{item.company}</h3><p>{item.role}</p></div>
              <div className="experience-row-copy">
                <p>{item.summary}</p>
                <details className="experience-details"><summary>Contribution details</summary><ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></details>
              </div>
              <div className="experience-row-meta">
                <p>{item.period}</p><p>{item.location}</p>
                {item.metrics[0] ? <strong>{item.metrics[0].value} <small>{item.metrics[0].label}</small></strong> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="home-section projects-section section-shell" id="work" data-nav-section aria-labelledby="work-title">
      <SectionHeading eyebrow="02 / Selected projects" title="Software you can inspect." intro="Each project pairs an engineering decision with a working browser demonstration or architecture walkthrough." id="work-title" />
      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-card" key={project.id} data-reveal>
            <div className="project-card-copy">
              <p>Project / {project.number}</p><h3>{project.title}</h3><p>{project.description}</p>
              <ul aria-label={`${project.title} technologies`}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
              <a href={`/work/${project.slug}`}>Read the project <span aria-hidden="true">↗</span></a>
            </div>
            <div className="project-card-visual">
              <div className="visual-caption"><span>Architecture illustration</span><small>{project.subtitle}</small></div>
              <ArchitectureThumbnail kind={index === 0 ? "kv" : "collaboration"} />
              <p>{project.decisions[0]}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="home-section education-section" id="education" data-nav-section aria-labelledby="education-title">
      <div className="section-shell">
        <SectionHeading eyebrow="03 / Education" title="The foundations behind the systems." intro="Graduate and undergraduate study across data, databases, networks, operating systems, and software engineering." id="education-title" />
        <div className="education-grid">
          {education.map((item, index) => (
            <article key={item.id} data-reveal>
              <span>0{index + 1}</span><h3>{item.school}</h3><p className="degree">{item.degree}</p>
              <dl>
                <div><dt>{item.scoreLabel}</dt><dd>{item.score}</dd></div>
                <div><dt>Study period</dt><dd>{item.period}</dd></div>
                <div><dt>Location</dt><dd>{item.location}</dd></div>
              </dl>
              <h4>Selected coursework</h4><ul>{item.subjects.map((subject) => <li key={subject}>{subject}</li>)}</ul>
              {"note" in item ? <p className="education-note">{item.note}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="home-section about-section" id="about" data-nav-section aria-labelledby="about-title">
      <div className="section-shell">
        <SectionHeading eyebrow="04 / About and contact" title="Systems thinking, product care." intro="I build backend foundations and the interfaces that make their behavior clear." id="about-title" />
        <div className="about-grid">
          <div className="about-statement" data-reveal>
            <p>I am a software engineer based in Seattle. My work spans APIs, relational data, real-time systems, and accessible product interfaces.</p>
            <p>Outside engineering, I write in English and Hindi. <a href="/poems">Read the poetry collection ↗</a></p>
          </div>
          <div className="tool-index" data-reveal><p>Working set</p><dl>{toolGroups.map((group) => <div key={group.label}><dt>{group.label}</dt><dd>{group.tools.join(" / ")}</dd></div>)}</dl></div>
        </div>
        <div className="contact-block" id="contact" data-reveal>
          <p>Available for software engineering opportunities</p><h3>Let&apos;s build something dependable.</h3>
          <div className="email-row"><a href={`mailto:${profile.email}`}>{profile.email}</a><CopyEmail email={profile.email} /></div>
          <nav aria-label="Contact links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href="/Harsh_Dobariya_Resume.pdf" target="_blank">Resume ↗</a><a href="#top">Back to top ↑</a>
          </nav>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="top">
      <ScrollMotion /><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader />
      <div id="main-content">
        <section className="hero section-shell" id="intro" data-nav-section aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-eyebrow" data-reveal>Software engineer / Seattle, Washington</p>
            <h1 id="hero-title" data-reveal>Software engineer focused on <em>backend systems</em> and reliable data flows.</h1>
            <p className="hero-support" data-reveal>I&apos;ve modernized a production billing workflow and built a real-time collaboration app and a concurrent C++ key-value store.</p>
            <div className="hero-actions" data-reveal><a className="primary-action" href="#work">View work <span aria-hidden="true">↓</span></a><a href="/Harsh_Dobariya_Resume.pdf" target="_blank">Resume <span aria-hidden="true">↗</span></a></div>
            <p className="hero-status" data-reveal><i /> Available for software engineering roles. Open to relocate for the right opportunity.</p>
          </div>
          <HeroCollaborationPreview />
        </section>
        <EvidenceStrip /><ExperienceSection /><ProjectsSection /><EducationSection /><AboutSection />
      </div>
    </main>
  );
}
