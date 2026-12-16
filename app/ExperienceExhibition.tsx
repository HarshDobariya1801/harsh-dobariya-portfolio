"use client";

import { useState, type KeyboardEvent } from "react";
import { experience } from "./portfolio-data";

const narratives: Record<string, { problem: string; contribution: string; architecture: string[] }> = {
  "community-dreams": {
    problem: "Volunteer and project operations needed clearer, dependable product workflows.",
    contribution: "Built and maintained React interfaces, REST APIs, task tracking, forms, and dashboards.",
    architecture: ["React workflows", "REST APIs", "Task and user operations"],
  },
  "ninja-technolabs": {
    problem: "A fragmented legacy billing workflow made related invoice updates difficult to keep consistent.",
    contribution: "Re-architected the flow around explicit API contracts, relational schemas, and transactional updates.",
    architecture: ["React form", "Node.js API", "MySQL transaction", "Related invoices"],
  },
  brainybeam: {
    problem: "Customer data was inconsistent across sources and the delivery path lacked clear feedback.",
    contribution: "Normalized the MySQL schema and rebuilt CI steps around caching, parallelization, and visible checks.",
    architecture: ["Source data", "Normalized MySQL", "GitHub Actions", "Deployment status"],
  },
  freelance: {
    problem: "A startup application needed faster delivery and protected access across its React and Node.js surface.",
    contribution: "Connected REST APIs, implemented JWT authentication, and improved Lighthouse page-load performance.",
    architecture: ["React client", "REST API", "JWT boundary", "Node.js service"],
  },
};

export default function ExperienceExhibition() {
  const [selected, setSelected] = useState(1);
  const item = experience[selected];
  const narrative = narratives[item.id];

  const moveSelection = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const next = (index + direction + experience.length) % experience.length;
    setSelected(next);
    document.getElementById(`employer-${experience[next].id}`)?.focus();
  };

  return (
    <div className="experience-exhibition">
      <div className="employer-selector" role="tablist" aria-label="Professional experience">
        {experience.map((role, index) => (
          <button
            id={`employer-${role.id}`}
            role="tab"
            aria-selected={selected === index}
            aria-controls="experience-record"
            tabIndex={selected === index ? 0 : -1}
            key={role.id}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => moveSelection(event, index)}
          >
            <span>{role.period}</span>
            <strong>{role.shortCompany}</strong>
            <small>{role.role}</small>
          </button>
        ))}
      </div>

      <article className="experience-display" id="experience-record" role="tabpanel" aria-labelledby={`employer-${item.id}`} key={item.id}>
        <header>
          <p>{item.location}</p>
          <h2>{item.company}</h2>
          <p>{item.role}</p>
        </header>
        <div className="experience-story">
          <div><span>Problem</span><p>{narrative.problem}</p></div>
          <div><span>Contribution</span><p>{narrative.contribution}</p></div>
        </div>
        <div className="experience-architecture" role="img" aria-label={`${item.company} implementation path`}>
          {narrative.architecture.map((node) => <span key={node}>{node}<i /></span>)}
        </div>
        <ul className="experience-details">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <div className="experience-results" aria-label="Reported portfolio outcomes">
          {item.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
        </div>
        <p className="metric-qualification">Reported figures preserved from the existing portfolio. Measurement notes are not included in this repository.</p>
      </article>
    </div>
  );
}
