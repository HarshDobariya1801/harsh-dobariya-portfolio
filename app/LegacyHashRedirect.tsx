"use client";

import { useEffect } from "react";

const legacyRooms: Record<string, string> = {
  experience: "/experience",
  work: "/work",
  education: "/education",
  poetry: "/poems",
  about: "/about",
  contact: "/contact",
};

export default function LegacyHashRedirect() {
  useEffect(() => {
    const room = legacyRooms[window.location.hash.slice(1)];
    if (room) window.location.replace(room);
  }, []);

  return null;
}
