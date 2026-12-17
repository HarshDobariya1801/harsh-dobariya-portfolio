import type { Metadata } from "next";
import EducationJourney from "../EducationJourney";
import RoomFooter from "../RoomFooter";
import RoomIntro from "../RoomIntro";
import ScrollMotion from "../ScrollMotion";
import SiteHeader from "../SiteHeader";

export const metadata: Metadata = { title: "Education | Harsh Dobariya", alternates: { canonical: "/education" } };

export default function EducationPage() {
  return (
    <main className="room-page education-room" id="top" tabIndex={-1}>
      <ScrollMotion /><a className="skip-link" href="#room-content">Skip to education</a><SiteHeader current="education" />
      <div className="room-shell" id="room-content">
        <RoomIntro eyebrow="Academic journey" title="From Gujarat to Arizona." intro="A technical foundation shaped by computing fundamentals, data, networks, and intelligent systems." room="copper" />
        <EducationJourney />
        <RoomFooter current="education" />
      </div>
    </main>
  );
}
