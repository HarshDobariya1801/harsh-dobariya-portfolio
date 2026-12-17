import type { Metadata } from "next";
import CopyEmail from "../CopyEmail";
import RoomFooter from "../RoomFooter";
import ScrollMotion from "../ScrollMotion";
import SiteHeader from "../SiteHeader";
import { profile } from "../portfolio-data";

export const metadata: Metadata = { title: "Contact | Harsh Dobariya", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <main className="room-page contact-room" id="top" tabIndex={-1}>
      <ScrollMotion /><a className="skip-link" href="#room-content">Skip to contact</a><SiteHeader current="contact" />
      <section className="contact-space" id="room-content" aria-labelledby="contact-title">
        <p>Connections / Seattle, Washington</p>
        <h1 id="contact-title">Let&apos;s build something.</h1>
        <p>Available for software engineering opportunities. Open to relocate for the right opportunity.</p>
        <div className="contact-email"><a href={`mailto:${profile.email}`}>{profile.email}</a><CopyEmail email={profile.email} /></div>
        <nav aria-label="Contact destinations">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href="/Harsh_Dobariya_Resume.pdf" target="_blank">Résumé</a>
        </nav>
        <RoomFooter current="contact" />
      </section>
    </main>
  );
}
