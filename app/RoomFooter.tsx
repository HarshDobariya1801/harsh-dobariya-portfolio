/* eslint-disable @next/next/no-html-link-for-pages -- Native links preserve reliable cross-document navigation. */
const rooms = [
  { id: "experience", href: "/experience", label: "Experience", tone: "forest" },
  { id: "work", href: "/work", label: "Systems Lab", tone: "mineral" },
  { id: "education", href: "/education", label: "Education", tone: "copper" },
  { id: "poems", href: "/poems", label: "Poetry", tone: "sage" },
  { id: "about", href: "/about", label: "About", tone: "earth" },
  { id: "contact", href: "/contact", label: "Contact", tone: "copper" },
] as const;

export default function RoomFooter({ current }: { current: (typeof rooms)[number]["id"] }) {
  const index = rooms.findIndex((room) => room.id === current);
  const previous = rooms[index - 1];
  const next = rooms[index + 1];

  return (
    <nav className="room-sequence" aria-label="Room navigation">
      <div>
        {previous ? <a data-transition-link data-room={previous.tone} href={previous.href}><span>Previous room</span><strong>{previous.label}</strong></a> : null}
      </div>
      <a className="room-sequence-entrance" data-transition-link data-room="entrance" href="/">Return to entrance</a>
      <div>
        {next ? <a data-transition-link data-room={next.tone} href={next.href}><span>Next room</span><strong>{next.label}</strong></a> : null}
      </div>
    </nav>
  );
}
