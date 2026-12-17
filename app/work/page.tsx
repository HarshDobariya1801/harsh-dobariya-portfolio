import type { Metadata } from "next";
import RoomArchitecture from "../RoomArchitecture";
import RoomFooter from "../RoomFooter";
import RoomIntro from "../RoomIntro";
import ScrollMotion from "../ScrollMotion";
import SiteHeader from "../SiteHeader";
import { projects } from "../portfolio-data";

export const metadata: Metadata = { title: "Systems Lab | Harsh Dobariya", alternates: { canonical: "/work" } };

export default function WorkPage() {
  return (
    <main className="room-page systems-room" id="top" tabIndex={-1}>
      <ScrollMotion /><a className="skip-link" href="#room-content">Skip to systems lab</a><SiteHeader current="work" />
      <div className="room-shell" id="room-content">
        <RoomIntro eyebrow="Systems Lab" title="Built to be understood." intro="Two engineering exhibits organized around their hardest boundaries: concurrent state and live distributed collaboration." room="mineral" />
        <div className="systems-exhibition">
          {projects.map((project, index) => (
            <article className="system-exhibit" key={project.id} data-reveal>
              <div className="system-exhibit-copy">
                <p>{project.subtitle}</p>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <div className="system-decision"><span>Engineering decision</span><p>{project.decisions[0]}</p></div>
                <ul aria-label={`${project.title} technologies`}>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
                <a data-transition-link data-room="mineral" href={`/work/${project.slug}`}>Enter this project</a>
              </div>
              <div className="system-exhibit-visual">
                <RoomArchitecture kind={index === 0 ? "kv" : "collaboration"} />
                <p>{index === 0 ? "The browser demonstration traces deterministic commands; it is not the C++ runtime." : "The working demonstration synchronizes two editable panels and exposes the documented event path."}</p>
              </div>
            </article>
          ))}
        </div>
        <RoomFooter current="work" />
      </div>
    </main>
  );
}
