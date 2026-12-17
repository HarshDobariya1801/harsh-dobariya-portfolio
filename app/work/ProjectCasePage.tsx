/* eslint-disable @next/next/no-html-link-for-pages -- Native navigation avoids Vinext's production next/link runtime crash. */
import LazyProjectDemo from "../LazyProjectDemo";
import ScrollMotion from "../ScrollMotion";
import SiteHeader from "../SiteHeader";
import ProjectAssistant from "./ProjectAssistant";
import { type ProjectCase } from "./project-content";
import { projectNotes } from "./project-notes";

function CaseArchitecture({ kind }: { kind: "kv" | "collaboration" }) {
  const nodes = kind === "kv"
    ? ["Clients", "TCP listener", "Worker pool", "KV engine", "Memory + AOF"]
    : ["Browser A", "Node server A", "Redis Pub/Sub", "Node server B", "Browser B"];
  return (
    <div className={`case-architecture ${kind}`} role="img" aria-label={kind === "kv" ? "Concurrent key-value server architecture" : "Real-time collaboration architecture"}>
      <div>{nodes.map((node, index) => <span key={node}><b>{node}</b><small>{index === 0 ? "input" : index === nodes.length - 1 ? "state" : "route"}</small></span>)}</div>
      <p>{kind === "kv" ? "TTL and LRU govern memory. AOF supports restart recovery." : "PostgreSQL persists durable workspace state below the live event path."}</p>
    </div>
  );
}

export default function ProjectCasePage({ project }: { project: ProjectCase }) {
  const note = projectNotes[project.slug];
  return (
    <main className="case-page" id="top" tabIndex={-1}>
      <ScrollMotion /><a className="skip-link" href="#case-content">Skip to project</a><SiteHeader current="work" />
      <article id="case-content">
        <header className="case-hero section-shell">
          <div className="case-hero-copy" data-reveal>
            <a data-transition-link data-room="mineral" href="/work">All projects</a><p>Project / {project.number}</p><h1>{project.title}</h1><p>{project.deck}</p>
            <ul>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
          </div>
          <div className="case-hero-visual" data-reveal><div className="visual-caption"><span>Architecture illustration</span><small>Based on documented project capabilities</small></div><CaseArchitecture kind={project.visual} /></div>
        </header>

        <section className="case-section case-built section-shell" aria-labelledby="built-title">
          <p>01 / What I built</p><div><h2 id="built-title">The system, in concrete terms.</h2><ol>{project.built.map((item) => <li key={item}>{item}</li>)}</ol></div>
        </section>

        {project.visual === "kv" ? <div className="section-shell"><ProjectAssistant /></div> : null}

        <section className="case-section case-decision section-shell" aria-labelledby="decision-title">
          <p>02 / Hard decision</p><div><h2 id="decision-title">{project.decision.title}</h2><p>{project.decision.body}</p><blockquote><span>Tradeoff</span>{project.decision.tradeoff}</blockquote></div>
        </section>

        <section className="case-demo-section" aria-labelledby="demo-title">
          <div className="section-shell"><div className="case-demo-heading"><p>03 / Working demonstration</p><div><h2 id="demo-title">Make the runtime behavior visible.</h2><p>This is a browser simulation of the documented architecture, not the production service.</p></div></div><div className="project-demo-frame"><div className="demo-caption"><span>Interactive demo</span><small>Use the controls below</small></div><LazyProjectDemo kind={project.visual === "kv" ? "kv" : "collaborative"} /></div></div>
        </section>

        <section className="case-section case-testing section-shell" aria-labelledby="testing-title">
          <p>04 / Verification</p><div><h2 id="testing-title">What is tested, and what is not claimed.</h2><ul>{project.testing.map((item) => <li key={item}>{item}</li>)}</ul>{note ? <aside><span>My note · Harsh</span><p>{note}</p></aside> : null}</div>
        </section>

        <footer className="case-next section-shell">
          <p>Project navigation</p>
          <a className="case-parent-link" data-transition-link data-room="mineral" href="/work">All projects</a>
          <a className="case-sibling-link" data-transition-link data-room="mineral" href={project.visual === "kv" ? "/work/real-time-collaborative-workspace" : "/work/concurrent-cpp-key-value-store"}><span>{project.visual === "kv" ? "Next project" : "Previous project"}</span>{project.visual === "kv" ? "Real-Time Collaborative Workspace" : "Concurrent C++ Key-Value Store"}</a>
          <a className="case-entrance-link" data-transition-link data-room="entrance" href="/">Return to entrance</a>
        </footer>
      </article>
    </main>
  );
}

