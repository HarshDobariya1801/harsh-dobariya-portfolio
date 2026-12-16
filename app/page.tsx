/* eslint-disable @next/next/no-html-link-for-pages -- Native navigation avoids Vinext's production next/link runtime crash. */
import type { CSSProperties } from "react";
import CopyEmail from "./CopyEmail";
import CountUp from "./CountUp";
import ConnectionMap from "./ConnectionMap";
import PortfolioGuide from "./PortfolioGuide";
import ScrollMotion from "./ScrollMotion";
import SiteHeader from "./SiteHeader";
import { poems } from "./poems/poems-data";
import { education, experience, profile, projects, toolGroups } from "./portfolio-data";

const ninja = experience.find((item) => item.id === "ninja-technolabs")!;
const otherExperience = experience.filter((item) => item.id !== "ninja-technolabs");

function SectionHeading({ marker, title, intro, id }: { marker: string; title: string; intro: string; id: string }) {
  return (
    <header className="section-heading" data-reveal>
      <p>{marker}</p>
      <div>
        <h2 id={id}>{title}</h2>
        <p>{intro}</p>
      </div>
    </header>
  );
}

function ArchitectureField({ kind }: { kind: "kv" | "collaboration" }) {
  const nodes = kind === "kv"
    ? ["TCP clients", "Listener", "Worker pool", "KV engine", "Memory"]
    : ["Browser A", "Node A", "Redis", "Node B", "Browser B"];

  return (
    <div className={`architecture-field ${kind}`} role="img" aria-label={kind === "kv" ? "TCP clients connect through a worker pool to an in-memory key-value engine with append-only recovery" : "Two browsers synchronize through Node.js WebSocket servers and Redis Pub/Sub while PostgreSQL stores durable state"}>
      <div className="architecture-route">
        {nodes.map((node, index) => (
          <span key={node}><i />{node}{index < nodes.length - 1 ? <b /> : null}</span>
        ))}
      </div>
      <div className="architecture-policies">
        {kind === "kv" ? <><span>TTL expiry</span><span>LRU eviction</span><span>AOF recovery</span></> : <><span>Presence</span><span>Live fan-out</span><span>PostgreSQL state</span></>}
      </div>
    </div>
  );
}

function ExperienceSection() {
  return (
    <section className="journal-section experience-section" id="experience" data-nav-section aria-labelledby="experience-title">
      <div className="section-shell">
        <SectionHeading marker="Connection 01 / Engineering in practice" title="Systems become real when people depend on them." intro="Production work across billing, APIs, data migration, product workflows, and delivery infrastructure." id="experience-title" />

        <article className="experience-case" id="ninja-work" data-reveal>
          <div className="case-index">
            <span>Featured field record</span>
            <p>{ninja.period}</p>
          </div>
          <div className="case-title">
            <p>{ninja.company} / {ninja.role}</p>
            <h3>Making invoice updates reliable during a billing migration.</h3>
            <p>{ninja.location}</p>
          </div>
          <div className="case-story">
            <div>
              <span>Situation</span>
              <p>A fragmented legacy workflow needed to move into one relational system without breaking related billing records.</p>
            </div>
            <div>
              <span>Engineering decision</span>
              <p>Use explicit REST contracts and transactional MySQL updates across the React and Node.js workflow.</p>
            </div>
            <div className="billing-field" role="img" aria-label="React form flows through a Node.js API into one MySQL transaction and related invoice records">
              {['React form', 'Node.js API', 'MySQL transaction', 'Related records'].map((node, index) => <span key={node}>{node}{index < 3 ? <i /> : null}</span>)}
            </div>
            <details className="field-details">
              <summary>Read the implementation record</summary>
              <ul>{ninja.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </details>
          </div>
          <div className="case-outcomes" aria-label="Reported portfolio outcomes">
            {ninja.metrics.filter((metric) => "featured" in metric && metric.featured).map((metric) => (
              <div key={metric.label}><strong><CountUp value={metric.value} /></strong><span>{metric.label}</span></div>
            ))}
            <p>Reported figures preserved from the existing portfolio. Measurement notes are not included in this repository.</p>
          </div>
        </article>

        <div className="experience-collection" aria-label="Additional professional experience">
          {otherExperience.map((item, index) => (
            <article className="experience-record" key={item.id} data-reveal>
              <div className="record-number"><span>0{index + 2}</span><i /></div>
              <div className="record-heading">
                <p>{item.period}</p>
                <h3>{item.company}</h3>
                <p>{item.role} / {item.location}</p>
              </div>
              <div className="record-body">
                <p>{item.summary}</p>
                <details className="field-details"><summary>Contribution details</summary><ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></details>
              </div>
              <div className="record-outcome">
                {item.metrics[0] ? <><strong>{item.metrics[0].value}</strong><span>{item.metrics[0].label}</span></> : null}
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
    <section className="journal-section systems-section" id="work" data-nav-section aria-labelledby="work-title">
      <div className="section-shell">
        <SectionHeading marker="Connection 02 / The Systems Lab" title="Inspect the behavior, not just the technology list." intro="Two projects presented through their hardest boundaries: concurrent state and live distributed collaboration." id="work-title" />
        <div className="systems-lab">
          {projects.map((project, index) => (
            <article className={`lab-record lab-record-${index + 1}`} key={project.id} data-reveal>
              <div className="lab-copy">
                <p>Experiment {project.number}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="lab-decision"><span>Design decision</span><p>{project.decisions[0]}</p></div>
                <ul aria-label={`${project.title} technologies`}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
                <a data-transition-link href={`/work/${project.slug}`}>Open the working project record</a>
              </div>
              <div className="lab-visual">
                <div className="visual-index"><span>{index === 0 ? "Command path" : "Edit path"}</span><small>{project.subtitle}</small></div>
                <ArchitectureField kind={index === 0 ? "kv" : "collaboration"} />
                <p>{index === 0 ? "The browser demo traces deterministic commands. It is not the C++ runtime." : "The browser demo synchronizes two editable panels and exposes the documented event path."}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="journal-section education-section" id="education" data-nav-section aria-labelledby="education-title">
      <div className="section-shell">
        <SectionHeading marker="Connection 03 / The roots" title="Two places, one evolving technical foundation." intro="A line from Gujarat to Arizona through computing fundamentals, data, networks, and intelligent systems." id="education-title" />
        <div className="education-journey" data-reveal>
          <div className="journey-line" aria-hidden="true"><i /><i /><span>India</span><span>United States</span></div>
          {education.slice().reverse().map((item, index) => (
            <article key={item.id}>
              <div className="education-marker"><span>0{index + 1}</span><i /></div>
              <p>{item.period}</p>
              <h3>{item.school}</h3>
              <p className="degree">{item.degree}</p>
              <dl>
                <div><dt>{item.scoreLabel}</dt><dd>{item.score}</dd></div>
                <div><dt>Location</dt><dd>{item.location}</dd></div>
              </dl>
              <details className="field-details"><summary>Selected coursework</summary><ul>{item.subjects.map((subject) => <li key={subject}>{subject}</li>)}</ul></details>
              {"note" in item ? <p className="education-note">{item.note}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PoetrySection() {
  const featured = poems[4];
  return (
    <section className="journal-section poetry-section" id="poetry" data-nav-section aria-labelledby="poetry-title">
      <div className="section-shell poetry-shell">
        <div className="poetry-image" data-reveal>
          <picture>
            <source media="(max-width: 640px)" srcSet="/poems/poems-cover-720.webp" />
            <img src="/poems/poems-cover-1600.webp" alt="A solitary tree beside calm water under layered clouds" decoding="async" fetchPriority="low" width="1600" height="900" />
          </picture>
          <span>Quiet field / Poems</span>
        </div>
        <div className="poetry-copy" data-reveal>
          <p>Connection 04 / The quiet side</p>
          <h2 id="poetry-title">Some questions arrive as systems. Others arrive as poems.</h2>
          <p>English and Hindi writing on love, distance, identity, and looking within, preserved with its original rhythm and line breaks.</p>
          <blockquote lang="hi">“उस पते पर कोई नहीं था”<span>Featured poem</span></blockquote>
          <div>
            <a data-transition-link href={`/poems/${featured.slug}`}>Read the featured poem</a>
            <a data-transition-link href="/poems">Open all poems</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="journal-section about-section" id="about" data-nav-section aria-labelledby="about-title">
      <div className="section-shell">
        <SectionHeading marker="Connection 05 / The person" title="The work is technical. The reasons are human." intro="A practice shaped by systems thinking, careful interfaces, curiosity, and the habit of returning to first principles." id="about-title" />
        <div className="about-composition">
          <div className="about-essay" data-reveal>
            <p>I&apos;m a software engineer based in Seattle, building backend foundations and the products they power.</p>
            <p>My path from India to the United States has made me attentive to context: how people understand a system, where trust breaks, and what must stay reliable when conditions change.</p>
            <p>Beyond engineering, I read around philosophy and spiritual inquiry, write poetry in English and Hindi, and keep learning about distributed systems and intelligent applications.</p>
          </div>
          <div className="interest-field" data-reveal aria-label="Connected interests">
            {['Distributed systems', 'Artificial intelligence', 'Philosophy', 'Poetry', 'Continuous learning', 'Meaningful products'].map((interest, index) => <span key={interest} style={{ '--interest-index': index } as CSSProperties}>{interest}</span>)}
            <i aria-hidden="true" />
          </div>
          <div className="tool-index" data-reveal>
            <p>Working set</p>
            <dl>{toolGroups.map((group) => <div key={group.label}><dt>{group.label}</dt><dd>{group.tools.join(" / ")}</dd></div>)}</dl>
          </div>
        </div>

        <div className="guide-section" aria-labelledby="guide-title">
          <div className="guide-heading" data-reveal>
            <p>Ask the portfolio</p>
            <h2 id="guide-title">A small index of useful questions.</h2>
            <p>This is an honest local guide to verified content, not a chatbot pretending to be Harsh.</p>
          </div>
          <PortfolioGuide />
        </div>

        <div className="contact-block" id="contact" data-reveal>
          <div>
            <p>Connection 06 / Contact</p>
            <h3>Let&apos;s build something dependable and worth understanding.</h3>
          </div>
          <div className="contact-actions">
            <p>Available for software engineering opportunities. Open to relocate for the right opportunity.</p>
            <div className="email-row"><a href={`mailto:${profile.email}`}>{profile.email}</a><CopyEmail email={profile.email} /></div>
            <nav aria-label="Contact links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href="/Harsh_Dobariya_Resume.pdf" target="_blank">Resume</a>
              <a data-transition-link href="#top">Back to the map</a>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="top">
      <ScrollMotion />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <div id="main-content">
        <section className="field-hero section-shell" id="intro" data-nav-section aria-labelledby="hero-title">
          <div className="field-hero-copy">
            <p className="hero-kicker" data-reveal>Software engineer / Seattle, Washington</p>
            <p className="hero-name" data-reveal>Harsh Dobariya</p>
            <h1 id="hero-title" data-reveal>Where logic<br />meets <em>imagination.</em></h1>
            <p className="hero-support" data-reveal>I build software systems, explore ideas, and occasionally turn thoughts into poetry.</p>
            <div className="hero-actions" data-reveal>
              <a className="primary-action" data-transition-link href="#experience">Experience</a>
              <a href="/Harsh_Dobariya_Resume.pdf" target="_blank">Resume</a>
              <a data-transition-link href="#work">Systems Lab</a>
            </div>
            <p className="hero-status" data-reveal><i /> Available for software engineering roles. Open to relocate.</p>
          </div>
          <ConnectionMap />
        </section>

        <div className="journal-opening section-shell" aria-label="Field journal introduction" data-reveal>
          <span>Field journal / 2026</span>
          <p>Six connected studies of engineering, learning, writing, and the questions that keep the work alive.</p>
          <i />
        </div>

        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <PoetrySection />
        <AboutSection />
      </div>
    </main>
  );
}
