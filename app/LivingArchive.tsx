"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";

const rooms = [
  { href: "/experience", label: "Experience", note: "Professional work", x: 17, y: 28, tone: "forest" },
  { href: "/work", label: "Systems Lab", note: "Engineering projects", x: 70, y: 17, tone: "mineral" },
  { href: "/education", label: "Education", note: "Academic journey", x: 82, y: 52, tone: "copper" },
  { href: "/poems", label: "Poetry", note: "Creative writing", x: 63, y: 80, tone: "sage" },
  { href: "/about", label: "About", note: "Personal identity", x: 23, y: 75, tone: "earth" },
  { href: "/contact", label: "Contact", note: "Connections", x: 44, y: 49, tone: "copper" },
] as const;

export default function LivingArchive() {
  const [active, setActive] = useState("Contact");

  const move = (event: PointerEvent<HTMLElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    event.currentTarget.style.setProperty("--scene-x", `${(x * 9).toFixed(2)}px`);
    event.currentTarget.style.setProperty("--scene-y", `${(y * 7).toFixed(2)}px`);
  };

  return (
    <div className="archive-stage" onPointerMove={move} onPointerLeave={(event) => { event.currentTarget.style.removeProperty("--scene-x"); event.currentTarget.style.removeProperty("--scene-y"); }}>
      <svg className="archive-ribbon" viewBox="0 0 900 700" role="img" aria-labelledby="ribbon-title ribbon-description">
        <title id="ribbon-title">A folded architectural ribbon connecting the portfolio rooms</title>
        <desc id="ribbon-description">Six folded surfaces move between precise technical lines and softer organic curves.</desc>
        <defs>
          <linearGradient id="ribbon-main" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7f1e6"/><stop offset=".55" stopColor="#d5d0c1"/><stop offset="1" stopColor="#9a9d8d"/></linearGradient>
          <linearGradient id="ribbon-dark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#294941"/><stop offset="1" stopColor="#112720"/></linearGradient>
          <linearGradient id="ribbon-copper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d29877"/><stop offset="1" stopColor="#9f5e43"/></linearGradient>
          <filter id="ribbon-shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="22" stdDeviation="24" floodColor="#1b2d27" floodOpacity=".18"/></filter>
        </defs>
        <g className="ribbon-lines" fill="none" stroke="#29463e" strokeOpacity=".19">
          <path d="M34 148C188 35 326 112 418 235S646 435 864 328"/>
          <path d="M6 198C188 89 315 152 400 258S627 478 886 375"/>
          <path d="M82 607C213 504 340 532 458 597S718 678 873 541"/>
          <path d="M624 23C566 157 635 246 777 295"/>
        </g>
        <g className="ribbon-body" filter="url(#ribbon-shadow)">
          <path d="M150 310L360 153L487 254L303 416Z" fill="url(#ribbon-main)"/>
          <path d="M360 153L681 231L487 254Z" fill="#e6e0d5"/>
          <path d="M303 416L487 254L635 392L457 536Z" fill="url(#ribbon-dark)"/>
          <path d="M487 254L681 231L758 350L635 392Z" fill="url(#ribbon-copper)"/>
          <path d="M457 536L635 392L718 506L556 613Z" fill="#b9bdad"/>
          <path d="M303 416L457 536L556 613L379 566Z" fill="#f0eadd"/>
        </g>
        <g className="ribbon-seams" fill="none" stroke="#18362f" strokeWidth="1.3" strokeOpacity=".58">
          <path d="M150 310L360 153L681 231L758 350L718 506L556 613L379 566L303 416Z"/>
          <path d="M360 153L487 254L303 416M681 231L487 254L635 392L718 506M303 416L457 536L556 613"/>
        </g>
        <g className="ribbon-orbits" fill="none" stroke="#bd7955" strokeWidth="1.2" strokeDasharray="3 8" strokeOpacity=".7">
          <ellipse cx="465" cy="363" rx="270" ry="177" transform="rotate(16 465 363)"/>
          <ellipse cx="465" cy="363" rx="199" ry="301" transform="rotate(61 465 363)"/>
        </g>
      </svg>

      <nav className="archive-navigation" aria-label="Living archive rooms">
        {rooms.map((room) => (
          <a
            data-transition-link
            data-room={room.tone}
            href={room.href}
            key={room.href}
            className={active === room.label ? "is-active" : undefined}
            style={{ "--point-x": `${room.x}%`, "--point-y": `${room.y}%` } as CSSProperties}
            onPointerEnter={() => setActive(room.label)}
            onFocus={() => setActive(room.label)}
          >
            <i aria-hidden="true" />
            <span>{room.label}<small>{room.note}</small></span>
          </a>
        ))}
      </nav>
      <div className="archive-coordinate" aria-hidden="true"><span>Logic</span><i /><span>Imagination</span></div>
    </div>
  );
}
