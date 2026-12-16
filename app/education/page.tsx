import type { Metadata } from "next";
import EducationJourney from "../EducationJourney";
import RoomIntro from "../RoomIntro";
import ScrollMotion from "../ScrollMotion";
import SiteHeader from "../SiteHeader";

export const metadata: Metadata = { title: "Education | Harsh Dobariya", alternates: { canonical: "/education" } };

export default function EducationPage() {
  return (
    <main className="room-page education-room" id="top">
      <ScrollMotion /><a className="skip-link" href="#room-content">Skip to education</a><SiteHeader current="education" />
      <div className="room-shell" id="room-content">
        <RoomIntro eyebrow="Academic journey" title="From Gujarat to Arizona, through systems and ideas." intro="A technical foundation shaped by computing fundamentals, data, networks, and intelligent systems." />
        <EducationJourney />
      </div>
    </main>
  );
}
