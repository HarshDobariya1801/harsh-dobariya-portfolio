"use client";

import { useState, type KeyboardEvent } from "react";
import { education } from "./portfolio-data";

const ordered = [...education].reverse();

export default function EducationJourney() {
  const [selected, setSelected] = useState(1);
  const item = ordered[selected];

  const moveSelection = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : -1) + ordered.length) % ordered.length;
    setSelected(next);
    document.getElementById(`school-${ordered[next].id}`)?.focus();
  };

  return (
    <div className="education-exhibition">
      <div className="education-route" aria-hidden="true">
        <svg viewBox="0 0 900 320"><path d="M70 224C272 42 491 312 826 92"/><circle cx="70" cy="224" r="7"/><circle cx="826" cy="92" r="7"/></svg>
        <span>Gujarat</span><span>Arizona</span>
      </div>
      <div className="school-selector" role="tablist" aria-label="Academic journey">
        {ordered.map((school, index) => (
          <button id={`school-${school.id}`} role="tab" aria-selected={selected === index} aria-controls="school-record" tabIndex={selected === index ? 0 : -1} key={school.id} onClick={() => setSelected(index)} onKeyDown={(event) => moveSelection(event, index)}>
            <span>{school.period}</span><strong>{school.school}</strong><small>{school.location}</small>
          </button>
        ))}
      </div>
      <article className="school-record" id="school-record" role="tabpanel" aria-labelledby={`school-${item.id}`} key={item.id}>
        <header><p>{item.edition}</p><h2>{item.school}</h2><p>{item.degree}</p></header>
        <dl><div><dt>{item.scoreLabel}</dt><dd>{item.score}</dd></div><div><dt>Location</dt><dd>{item.location}</dd></div></dl>
        <div className="coursework"><span>Selected coursework</span><ul>{item.subjects.map((subject) => <li key={subject}>{subject}</li>)}</ul></div>
        {"note" in item ? <p className="education-note">{item.note}</p> : null}
      </article>
    </div>
  );
}
