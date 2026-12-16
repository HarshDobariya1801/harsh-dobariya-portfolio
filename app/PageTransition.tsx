"use client";

import { useEffect, useRef } from "react";

export default function PageTransition() {
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleClick = (event: MouseEvent) => {
      if (reducedMotion || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as Element | null;
      const link = target?.closest<HTMLAnchorElement>("a[data-transition-link]");
      if (!link || link.target === "_blank" || link.origin !== window.location.origin) return;

      const url = new URL(link.href);
      const isSamePageHash = url.pathname === window.location.pathname && url.hash;
      event.preventDefault();
      document.documentElement.classList.add("is-route-leaving");

      timer.current = window.setTimeout(() => {
        if (isSamePageHash) {
          const destination = document.querySelector<HTMLElement>(url.hash);
          history.pushState(null, "", url.hash);
          destination?.scrollIntoView({ behavior: "smooth", block: "start" });
          window.setTimeout(() => document.documentElement.classList.remove("is-route-leaving"), 250);
          return;
        }
        window.location.assign(url.href);
      }, 280);
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
      if (timer.current) window.clearTimeout(timer.current);
      document.documentElement.classList.remove("is-route-leaving");
    };
  }, []);

  return <div className="route-transition" aria-hidden="true"><i /><span /></div>;
}
