"use client";

import { useEffect, useRef } from "react";

export default function PageTransition() {
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("route-arrived");
    const arrival = window.setTimeout(() => root.classList.remove("route-arrived"), 700);

    const handleClick = (event: MouseEvent) => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[data-transition-link]");
      if (!link || link.target === "_blank" || link.origin !== window.location.origin || link.pathname === window.location.pathname) return;

      event.preventDefault();
      root.dataset.transitionRoom = link.dataset.room ?? "entrance";
      root.classList.add("is-route-leaving");
      timer.current = window.setTimeout(() => window.location.assign(link.href), 520);
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
      window.clearTimeout(arrival);
      if (timer.current) window.clearTimeout(timer.current);
      root.classList.remove("is-route-leaving", "route-arrived");
      delete root.dataset.transitionRoom;
    };
  }, []);

  return <div className="route-transition" aria-hidden="true"><i /><span /><b /></div>;
}
