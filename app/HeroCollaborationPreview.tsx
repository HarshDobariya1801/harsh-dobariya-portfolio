"use client";

import { useEffect, useRef, useState } from "react";

const stages = ["Client A", "WebSocket", "Redis", "Client B"] as const;

export default function HeroCollaborationPreview() {
  const [step, setStep] = useState(-1);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const runFlow = () => {
    clearTimers();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setStep(stages.length - 1);
      return;
    }
    setStep(0);
    stages.slice(1).forEach((_, index) => {
      timers.current.push(window.setTimeout(() => setStep(index + 1), (index + 1) * 360));
    });
  };

  return (
    <aside className="hero-preview" aria-labelledby="hero-preview-title" data-reveal>
      <header>
        <div>
          <p>Featured project / Architecture illustration</p>
          <h2 id="hero-preview-title">Real-Time Collaborative Workspace</h2>
        </div>
        <span className="preview-live"><i /> Interactive</span>
      </header>
      <div className="hero-editor-pair" aria-hidden="true">
        <div className={step === 0 ? "mini-editor is-active" : "mini-editor"}>
          <span><i /><i /><i /></span>
          <code><b>const</b> draft = <em>&quot;reliable&quot;</em>;<br />sync(draft);</code>
          <small>Harsh / editing</small>
        </div>
        <div className={step === 3 ? "mini-editor is-active" : "mini-editor"}>
          <span><i /><i /><i /></span>
          <code><b>const</b> draft = <em>&quot;reliable&quot;</em>;<br />sync(draft);</code>
          <small>Guest / synced</small>
        </div>
      </div>
      <div className="hero-sync-flow" aria-label="An edit travels from Client A through WebSocket servers and Redis to Client B">
        {stages.map((stage, index) => (
          <span className={step === index ? "is-active" : step > index ? "is-complete" : ""} key={stage}>
            <i />{stage}
          </span>
        ))}
      </div>
      <footer>
        <button type="button" onClick={runFlow}>Run edit flow</button>
        <a href="/work/real-time-collaborative-workspace">Open project <span aria-hidden="true">↗</span></a>
      </footer>
      <p className="sr-only" aria-live="polite">
        {step < 0 ? "Edit flow ready" : `Edit flow reached ${stages[step]}`}
      </p>
    </aside>
  );
}
