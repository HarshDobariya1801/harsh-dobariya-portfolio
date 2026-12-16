/* eslint-disable @next/next/no-html-link-for-pages -- Native navigation avoids Vinext's production next/link runtime crash. */
import { profile } from "./portfolio-data";

const links = [
  { href: "/#experience", label: "Experience", section: "experience" },
  { href: "/#work", label: "Projects", section: "work" },
  { href: "/#education", label: "Education", section: "education" },
  { href: "/poems", label: "Poems", section: "poems" },
] as const;

export default function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-header" data-site-header>
      <div className="site-header-inner section-shell">
        <a className="wordmark" href="/" aria-label="Harsh Dobariya, portfolio home">
          Harsh Dobariya
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <a
              href={link.href}
              key={link.href}
              data-nav-link={link.href.startsWith("/#") ? "" : undefined}
              aria-current={current === link.section ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-utilities">
          <a href="/Harsh_Dobariya_Resume.pdf" target="_blank">Resume <span aria-hidden="true">↗</span></a>
        </div>
        <details className="mobile-nav" data-mobile-nav>
          <summary>Menu</summary>
          <div className="mobile-menu-panel">
            <nav aria-label="Mobile navigation">
              <a href="/">Home</a>
              {links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
              <a href="/Harsh_Dobariya_Resume.pdf" target="_blank">Resume</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
