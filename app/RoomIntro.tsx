export default function RoomIntro({ eyebrow, title, intro, room }: { eyebrow: string; title: string; intro: string; room: string }) {
  return (
    <header className="room-intro" data-reveal>
      <p>{eyebrow}</p>
      <div className="room-intro-copy"><h1>{title}</h1><p>{intro}</p></div>
      <div className={`room-intro-mark ${room}`} aria-hidden="true"><i /><i /><i /></div>
    </header>
  );
}
