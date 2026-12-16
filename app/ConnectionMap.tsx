"use client";

import { useEffect, useRef, useState } from "react";

const connections = [
  {
    id: "experience",
    label: "Experience",
    note: "Production systems and the decisions behind them.",
    href: "#experience",
    x: 26,
    y: 29,
  },
  {
    id: "work",
    label: "Systems Lab",
    note: "Concurrency, real-time collaboration, and evidence.",
    href: "#work",
    x: 68,
    y: 24,
  },
  {
    id: "education",
    label: "Education",
    note: "Technical foundations across India and the United States.",
    href: "#education",
    x: 80,
    y: 54,
  },
  {
    id: "poetry",
    label: "Poetry",
    note: "English and Hindi poems on distance, love, and looking within.",
    href: "/poems",
    x: 58,
    y: 76,
  },
  {
    id: "about",
    label: "About",
    note: "The person, questions, and reading behind the systems.",
    href: "#about",
    x: 25,
    y: 70,
  },
  {
    id: "contact",
    label: "Contact",
    note: "A direct line for thoughtful engineering opportunities.",
    href: "#contact",
    x: 47,
    y: 50,
  },
] as const;

export default function ConnectionMap() {
  const [active, setActive] = useState<(typeof connections)[number]["id"]>("contact");
  const mapRef = useRef<HTMLDivElement>(null);
  const activeConnection = connections.find((connection) => connection.id === active) ?? connections[0];

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reducedMotion || !finePointer) return;

    let frame = 0;
    const handlePointerMove = (event: PointerEvent) => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const bounds = map.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        map.style.setProperty("--map-x", `${(x * 9).toFixed(2)}px`);
        map.style.setProperty("--map-y", `${(y * 7).toFixed(2)}px`);
      });
    };
    const reset = () => {
      map.style.removeProperty("--map-x");
      map.style.removeProperty("--map-y");
    };

    map.addEventListener("pointermove", handlePointerMove);
    map.addEventListener("pointerleave", reset);
    return () => {
      window.cancelAnimationFrame(frame);
      map.removeEventListener("pointermove", handlePointerMove);
      map.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div className="connection-map" ref={mapRef} data-reveal>
      <div className="map-paper" aria-hidden="true">
        <svg viewBox="0 0 760 650" preserveAspectRatio="xMidYMid slice">
          <g className="contour-field">
            <path d="M-32 122C76 24 192 25 282 81c89 56 117 157 226 170 111 13 173-76 279-31" />
            <path d="M-51 157C54 62 170 57 257 111c89 55 125 158 230 179 112 23 190-71 300-24" />
            <path d="M-54 197C43 105 148 91 236 140c94 52 132 160 234 188 111 31 200-54 318-14" />
            <path d="M-25 246C64 166 151 139 226 174c105 49 140 169 240 199 111 34 211-39 321-5" />
            <path d="M20 311c81-72 151-102 222-73 102 42 139 154 232 185 101 35 186-4 284 28" />
            <path d="M9 382c104-85 197-105 274-59 80 47 114 151 205 175 86 24 168-9 263 44" />
            <path d="M-17 458c133-91 249-96 327-35 67 53 95 135 177 160 82 25 151 4 240 67" />
            <path d="M71 538c101-59 203-59 275-9 55 38 92 100 151 116" />
            <path d="M138 22c7 67 47 109 98 132 68 31 133 25 192 72 57 46 62 111 104 144" />
            <path d="M191-20c2 59 32 104 83 130 66 34 142 24 199 80 42 41 44 94 82 124" />
          </g>
          <g className="connection-paths">
            <path className={active === "experience" ? "is-active" : ""} d="M360 325 198 188" />
            <path className={active === "work" ? "is-active" : ""} d="M360 325 516 156" />
            <path className={active === "education" ? "is-active" : ""} d="M360 325 606 351" />
            <path className={active === "poetry" ? "is-active" : ""} d="M360 325 440 494" />
            <path className={active === "about" ? "is-active" : ""} d="M360 325 190 456" />
            <path className={active === "contact" ? "is-active" : ""} d="M360 325 360 325" />
          </g>
          <circle className="map-origin" cx="360" cy="325" r="5" />
          <circle className="map-orbit" cx="360" cy="325" r="94" />
          <circle className="map-orbit map-orbit-large" cx="360" cy="325" r="173" />
        </svg>
      </div>

      <nav className="map-navigation" aria-label="Explore Harsh's portfolio">
        {connections.map((connection) => (
          <a
            className={active === connection.id ? "map-point is-active" : "map-point"}
            data-transition-link
            href={connection.href}
            key={connection.id}
            onBlur={() => setActive("contact")}
            onFocus={() => setActive(connection.id)}
            onMouseEnter={() => setActive(connection.id)}
            style={{ left: `${connection.x}%`, top: `${connection.y}%` }}
          >
            <span className="map-point-dot" />
            <span className="map-point-label">{connection.label}</span>
          </a>
        ))}
      </nav>

      <div className="map-caption" aria-live="polite">
        <span>Selected connection</span>
        <strong>{activeConnection.label}</strong>
        <p>{activeConnection.note}</p>
      </div>
      <p className="map-instruction">Select a point to follow the connection.</p>
    </div>
  );
}
