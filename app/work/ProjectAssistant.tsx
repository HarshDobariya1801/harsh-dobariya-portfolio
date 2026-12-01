"use client";

import { useEffect, useRef, useState } from "react";

type Topic = "recovery" | "concurrency" | "expiry" | "next";

const answers: Record<Topic, { question: string; answer: string; source: string; action: string; nodes: string[] }> = {
  recovery: {
    question: "What happens if the process crashes?",
    answer: "The documented design appends writes to an AOF. On restart, recovery replays that log to rebuild in-memory state. The website demo illustrates this path; it is not a durability benchmark.",
    source: "Existing portfolio record: append-only persistence and recovery",
    action: "Watch the recovery path",
    nodes: ["client", "engine", "aof", "restart", "memory"],
  },
  concurrency: {
    question: "How does the server handle multiple clients?",
    answer: "A TCP listener accepts connections and hands command work to a bounded worker pool. That boundary limits execution fan-out and keeps state access behind an explicit concurrency layer.",
    source: "Existing portfolio record: concurrent clients and bounded worker pool",
    action: "Show the concurrency boundary",
    nodes: ["clients", "listener", "workers", "engine"],
  },
  expiry: {
    question: "How do TTL expiration and LRU eviction interact?",
    answer: "Both policies are documented capabilities. The project source is not present in this website repository, so the exact precedence is not independently verifiable here. The diagram keeps expiration and capacity eviction as separate policy checks rather than inventing an order.",
    source: "Existing portfolio record; implementation order not available",
    action: "Highlight memory policies",
    nodes: ["engine", "ttl", "lru", "memory"],
  },
  next: {
    question: "What would Harsh change if he built this again?",
    answer: "The evidence-backed next step is a reproducible benchmark and failure-test harness, with workload, hardware, concurrency, and recovery conditions recorded alongside every result. Multi-node coordination would remain future work, not a current capability.",
    source: "Clearly marked future work",
    action: "Show the next verification layer",
    nodes: ["tests", "metrics", "future"],
  },
};

const diagramNodes = [
  ["clients", "Clients"], ["listener", "TCP listener"], ["workers", "Worker pool"], ["engine", "KV engine"],
  ["ttl", "TTL"], ["lru", "LRU"], ["memory", "Memory"], ["aof", "AOF"], ["restart", "Restart"],
  ["tests", "Failure tests"], ["metrics", "Benchmarks"], ["future", "Multi-node future"],
] as const;

export default function ProjectAssistant() {
  const [topic, setTopic] = useState<Topic>("recovery");
  const [walkIndex, setWalkIndex] = useState(-1);
  const timers = useRef<number[]>([]);
  const active = answers[topic];

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const selectTopic = (next: Topic) => {
    clearTimers();
    setTopic(next);
    setWalkIndex(-1);
  };

  const runWalkthrough = () => {
    clearTimers();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setWalkIndex(active.nodes.length - 1);
      return;
    }
    setWalkIndex(0);
    active.nodes.slice(1).forEach((_, index) => {
      timers.current.push(window.setTimeout(() => setWalkIndex(index + 1), (index + 1) * 360));
    });
  };

  const reached = walkIndex >= 0 ? active.nodes.slice(0, walkIndex + 1) : [];

  return (
    <section className="project-assistant" aria-labelledby="assistant-title">
      <div className="assistant-copy">
        <p>Reviewed project guide</p>
        <h2 id="assistant-title">Ask the project.</h2>
        <p className="assistant-intro">Choose a question to connect a reviewed answer to the relevant architecture path. No model or private data is used.</p>
        <div className="assistant-questions" role="group" aria-label="Project questions">
          {(Object.entries(answers) as [Topic, (typeof answers)[Topic]][]).map(([key, value]) => (
            <button type="button" key={key} aria-pressed={topic === key} onClick={() => selectTopic(key)}>{value.question}</button>
          ))}
        </div>
        <div className="assistant-answer" aria-live="polite">
          <span>Reviewed answer</span><h3>{active.question}</h3><p>{active.answer}</p><small>Source: {active.source}</small>
          <button type="button" onClick={runWalkthrough}>{active.action} <span aria-hidden="true">→</span></button>
        </div>
      </div>
      <div className="assistant-visual">
        <div className="visual-caption"><span>Interactive architecture map</span><small>Implemented and future work are separated</small></div>
        <div className={`assistant-map topic-${topic}`} role="img" aria-label={`Architecture diagram highlighting ${active.nodes.join(", ")}`}>
          {diagramNodes.map(([id, label]) => (
            <span
              className={`${active.nodes.includes(id) ? "is-related" : ""} ${reached.includes(id) ? "is-active" : ""} ${id === "future" ? "is-future" : ""}`}
              data-node={id}
              key={id}
            >
              <i />{label}
            </span>
          ))}
          <b aria-hidden="true" />
        </div>
        <p>{walkIndex < 0 ? "Select the action to trace this answer through the architecture." : `Step ${walkIndex + 1} of ${active.nodes.length}: ${active.nodes[walkIndex]}`}</p>
      </div>
    </section>
  );
}

