import type { Metadata } from "next";
import PortfolioGuide from "../PortfolioGuide";
import RoomFooter from "../RoomFooter";
import RoomIntro from "../RoomIntro";
import ScrollMotion from "../ScrollMotion";
import SiteHeader from "../SiteHeader";
import { toolGroups } from "../portfolio-data";

export const metadata: Metadata = { title: "About | Harsh Dobariya", alternates: { canonical: "/about" } };

const interests = ["Distributed systems", "Artificial intelligence", "Philosophy", "Spiritual inquiry", "Poetry", "Continuous learning"];

export default function AboutPage() {
  return (
    <main className="room-page about-room" id="top" tabIndex={-1}>
      <ScrollMotion /><a className="skip-link" href="#room-content">Skip to about</a><SiteHeader current="about" />
      <div className="room-shell" id="room-content">
        <RoomIntro eyebrow="Personal identity" title="Beyond the code." intro="A practice shaped by systems thinking, careful interfaces, curiosity, and a habit of returning to first principles." room="earth" />
        <section className="about-exhibition" aria-label="About Harsh Dobariya">
          <div className="about-portrait" data-reveal>
            <p>I&apos;m a software engineer based in Seattle, building backend foundations and the products they power.</p>
            <p>My path from India to the United States has made me attentive to context: how people understand a system, where trust breaks, and what must stay reliable when conditions change.</p>
            <p>Beyond engineering, I read around philosophy and spiritual inquiry, write poetry in English and Hindi, and keep learning about distributed systems and intelligent applications.</p>
          </div>
          <div className="about-orbit" aria-label="Connected interests" data-reveal>{interests.map((interest) => <span key={interest}>{interest}</span>)}<i aria-hidden="true" /></div>
          <div className="about-tools" data-reveal><p>Working set</p><dl>{toolGroups.map((group) => <div key={group.label}><dt>{group.label}</dt><dd>{group.tools.join(" / ")}</dd></div>)}</dl></div>
        </section>
        <RoomFooter current="about" />
        <section className="archive-guide" aria-labelledby="guide-heading">
          <header><p>Ask the portfolio</p><h2 id="guide-heading">A small index of useful questions.</h2><p>Curated answers grounded in this portfolio. No model, tracking, or private data.</p></header>
          <PortfolioGuide />
        </section>
      </div>
    </main>
  );
}
