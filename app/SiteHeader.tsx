/* eslint-disable @next/next/no-html-link-for-pages -- Native navigation avoids Vinext's production next/link runtime crash. */
import { profile } from "./portfolio-data";

const links = [
  { href: "/experience", label: "Experience", section: "experience", room: "forest" },
  { href: "/work", label: "Systems Lab", section: "work", room: "mineral" },
  { href: "/education", label: "Education", section: "education", room: "copper" },
  { href: "/poems", label: "Poetry", section: "poems", room: "sage" },
  { href: "/about", label: "About", section: "about", room: "earth" },
  { href: "/contact", label: "Contact", section: "contact", room: "copper" },
] as const;

export default function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-header" data-site-header data-current={current}>
      <div className="site-header-inner section-shell">
        <a className="wordmark" data-transition-link data-room="entrance" href="/" aria-label="Harsh Dobariya, archive entrance">
          <span>Harsh Dobariya</span><small>The Living Archive</small>
        </a>
        <nav className="desktop-nav" aria-label="Room navigator">
          {links.map((link) => (
            <a href={link.href} key={link.href} data-transition-link data-room={link.room} aria-current={current === link.section ? "page" : undefined}>{link.label}</a>
          ))}
        </nav>
        <div className="header-utilities">
          {current && current !== "entrance" ? <a className="return-entrance" data-transition-link data-room="entrance" href="/">Return to entrance</a> : null}
          <a href="/Harsh_Dobariya_Resume.pdf" target="_blank">Résumé</a>
        </div>
        <details className="mobile-nav" data-mobile-nav>
          <summary>Rooms</summary>
          <div className="mobile-menu-panel">
            <nav aria-label="Mobile exhibition rooms">
              <a data-transition-link data-room="entrance" href="/">Entrance</a>
              {links.map((link) => <a data-transition-link data-room={link.room} aria-current={current === link.section ? "page" : undefined} href={link.href} key={link.href}>{link.label}</a>)}
              <a href="/Harsh_Dobariya_Resume.pdf" target="_blank">Résumé</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
