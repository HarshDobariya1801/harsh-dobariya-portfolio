import type { Metadata } from "next";
import ExperienceExhibition from "../ExperienceExhibition";
import RoomIntro from "../RoomIntro";
import ScrollMotion from "../ScrollMotion";
import SiteHeader from "../SiteHeader";

export const metadata: Metadata = { title: "Experience | Harsh Dobariya", alternates: { canonical: "/experience" } };

export default function ExperiencePage() {
  return (
    <main className="room-page experience-room" id="top">
      <ScrollMotion /><a className="skip-link" href="#room-content">Skip to experience</a><SiteHeader current="experience" />
      <div className="room-shell" id="room-content">
        <RoomIntro eyebrow="Professional work" title="Systems become real when people depend on them." intro="An interactive record of billing, APIs, data migration, product workflows, and delivery infrastructure." />
        <ExperienceExhibition />
      </div>
    </main>
  );
}
