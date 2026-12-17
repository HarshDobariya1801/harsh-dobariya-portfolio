import LivingArchive from "./LivingArchive";
import SiteHeader from "./SiteHeader";

export default function Home() {
  return (
    <main className="entrance-room" id="top" tabIndex={-1}>
      <a className="skip-link" href="#entrance-content">Skip to entrance</a>
      <SiteHeader current="entrance" />
      <section className="entrance-scene" id="entrance-content" aria-labelledby="entrance-title">
        <div className="entrance-identity">
          <p>Seattle, Washington / Software Engineer</p>
          <h1 id="entrance-title">Harsh Dobariya</h1>
          <div className="entrance-intro">
            <span>Software engineer.</span>
            <em>Curious by nature.</em>
          </div>
        </div>
        <LivingArchive />
        <p className="entrance-note">Select a room to enter the living archive.</p>
      </section>
    </main>
  );
}
