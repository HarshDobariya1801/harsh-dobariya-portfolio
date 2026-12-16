"use client";

import { useState } from "react";

const answers = [
  {
    question: "What has Harsh built?",
    answer: "A concurrent C++ key-value store and a real-time collaborative workspace, alongside production React, Node.js, API, and relational-data work.",
    href: "/work",
    room: "mineral",
    link: "Explore the Systems Lab",
  },
  {
    question: "Where is his backend experience?",
    answer: "His documented work includes REST APIs, relational schema design, transactional billing updates, WebSockets, Redis Pub/Sub, and deployment pipelines.",
    href: "/experience",
    room: "forest",
    link: "Read the experience records",
  },
  {
    question: "How does the key-value store work?",
    answer: "TCP clients route commands to a bounded worker pool. Thread-safe in-memory state adds TTL and LRU policies, while an append-only file supports restart recovery.",
    href: "/work/concurrent-cpp-key-value-store",
    room: "mineral",
    link: "Open the project evidence",
  },
  {
    question: "What does he write about?",
    answer: "His English and Hindi poems explore love, distance, identity, and the inward questions that remain after certainty falls away.",
    href: "/poems",
    room: "sage",
    link: "Enter the poetry collection",
  },
] as const;

export default function PortfolioGuide() {
  const [selected, setSelected] = useState(0);
  const answer = answers[selected];

  return (
    <div className="portfolio-guide" data-reveal>
      <div className="guide-questions" role="group" aria-label="Reviewed portfolio questions">
        {answers.map((item, index) => (
          <button
            aria-pressed={selected === index}
            key={item.question}
            onClick={() => setSelected(index)}
            type="button"
          >
            {item.question}
          </button>
        ))}
      </div>
      <div className="guide-answer" aria-live="polite">
        <span>From the verified portfolio</span>
        <h3>{answer.question}</h3>
        <p>{answer.answer}</p>
        <a data-transition-link data-room={answer.room} href={answer.href}>{answer.link}</a>
        <small>Curated local answers. No model, tracking, or private data.</small>
      </div>
    </div>
  );
}
