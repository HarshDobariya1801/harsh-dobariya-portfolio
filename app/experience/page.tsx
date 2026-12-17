import type { Metadata } from "next";
import ExperienceExhibition from "../ExperienceExhibition";
import RoomFooter from "../RoomFooter";
import RoomIntro from "../RoomIntro";
import ScrollMotion from "../ScrollMotion";
import SiteHeader from "../SiteHeader";

export const metadata: Metadata = { title: "Experience | Harsh Dobariya", alternates: { canonical: "/experience" } };

export default function ExperiencePage() {
  return (
    <main className="room-page experience-room" id="top" tabIndex={-1}>
      <ScrollMotion /><a className="skip-link" href="#room-content">Skip to experience</a><SiteHeader current="experience" />
      <div className="room-shell" id="room-content">
        <RoomIntro eyebrow="Professional work" title="Engineering in practice." intro="An interactive record of billing, APIs, data migration, product workflows, and delivery infrastructure." room="forest" />
        <ExperienceExhibition />
        <RoomFooter current="experience" />
      </div>
    </main>
  );
}
