const siteRuntime = `
(() => {
  const root = document.documentElement;
  const legacyRooms = {
    experience: "/experience",
    work: "/work",
    education: "/education",
    poetry: "/poems",
    about: "/about",
    contact: "/contact"
  };
  const legacyRoom = legacyRooms[window.location.hash.slice(1)];
  if (window.location.pathname === "/" && legacyRoom) {
    window.location.replace(legacyRoom);
    return;
  }

  root.classList.add("route-arrived");
  window.setTimeout(() => root.classList.remove("route-arrived"), 700);

  let transitionTimer = 0;
  document.addEventListener("click", (event) => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    const target = event.target;
    const link = target instanceof Element ? target.closest("a[data-transition-link]") : null;
    if (
      !(link instanceof HTMLAnchorElement) ||
      link.target === "_blank" ||
      link.origin !== window.location.origin ||
      link.pathname === window.location.pathname
    ) return;

    event.preventDefault();
    root.dataset.transitionRoom = link.dataset.room || "entrance";
    root.classList.add("is-route-leaving");
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(() => window.location.assign(link.href), 520);
  });

  const activateArchiveLink = (event) => {
    const target = event.target;
    const link = target instanceof Element ? target.closest(".archive-navigation a") : null;
    if (!(link instanceof HTMLAnchorElement)) return;
    link.closest(".archive-navigation")?.querySelectorAll("a.is-active").forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
  };
  document.addEventListener("focusin", activateArchiveLink);
  document.addEventListener("pointerover", activateArchiveLink, { passive: true });

  document.addEventListener("toggle", (event) => {
    const menu = event.target;
    if (!(menu instanceof HTMLDetailsElement) || !menu.matches("[data-mobile-nav]") || !menu.open) return;
    window.requestAnimationFrame(() => menu.querySelector("a[href]")?.focus());
  }, true);

  document.addEventListener("keydown", (event) => {
    const menu = document.querySelector("[data-mobile-nav][open]");
    if (!(menu instanceof HTMLDetailsElement)) return;
    const summary = menu.querySelector("summary");
    if (event.key === "Escape") {
      menu.open = false;
      if (summary instanceof HTMLElement) summary.focus();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(menu.querySelectorAll("summary, a[href]"));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      if (last instanceof HTMLElement) last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      if (first instanceof HTMLElement) first.focus();
    }
  });

  const existingStyles = document.querySelector('link[data-deferred-styles="project-demos"]');
  if (existingStyles) {
    root.dataset.deferredStylesReady = "true";
    return;
  }

  let stylesLoading = false;
  let stylesTimer = 0;
  const removeStyleListeners = () => {
    window.removeEventListener("scroll", loadDemoStyles);
    window.removeEventListener("pointerdown", loadDemoStyles);
    window.removeEventListener("keydown", loadDemoStyles);
  };
  function loadDemoStyles() {
    if (stylesLoading) return;
    stylesLoading = true;
    window.clearTimeout(stylesTimer);
    removeStyleListeners();
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/project-demos.css";
    link.dataset.deferredStyles = "project-demos";
    link.addEventListener("load", () => { root.dataset.deferredStylesReady = "true"; }, { once: true });
    link.addEventListener("error", () => { root.dataset.deferredStylesReady = "true"; }, { once: true });
    document.head.append(link);
  }
  stylesTimer = window.setTimeout(loadDemoStyles, 3500);
  window.addEventListener("scroll", loadDemoStyles, { passive: true, once: true });
  window.addEventListener("pointerdown", loadDemoStyles, { passive: true, once: true });
  window.addEventListener("keydown", loadDemoStyles, { once: true });
})();
`;

export default function SiteRuntime() {
  return (
    <>
      <div className="route-transition" aria-hidden="true"><i /><span /><b /></div>
      <script dangerouslySetInnerHTML={{ __html: siteRuntime }} />
    </>
  );
}
