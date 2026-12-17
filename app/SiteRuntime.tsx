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

  let navigationFailsafe = 0;
  const resetNavigationState = () => {
    window.clearTimeout(navigationFailsafe);
    root.classList.remove("is-route-leaving", "is-room-departing", "route-arrived");
    delete root.dataset.transitionRoom;
    root.dataset.navigationState = "idle";
    root.style.removeProperty("overflow");
    document.body?.style.removeProperty("overflow");
  };

  resetNavigationState();
  window.addEventListener("pageshow", resetNavigationState);
  window.addEventListener("popstate", resetNavigationState);
  window.addEventListener("pagehide", resetNavigationState);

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
      (link.pathname === window.location.pathname && link.search === window.location.search)
    ) return;

    resetNavigationState();
    root.dataset.transitionRoom = link.dataset.room || "entrance";
    root.dataset.navigationState = "departing";
    root.classList.add("is-room-departing");
    try { window.sessionStorage.setItem("archive:focus-path", link.pathname); } catch {}
    navigationFailsafe = window.setTimeout(resetNavigationState, 650);
  });

  const activateArchiveLink = (event) => {
    const target = event.target;
    const link = target instanceof Element ? target.closest(".archive-navigation a") : null;
    if (!(link instanceof HTMLAnchorElement)) return;
    link.closest(".archive-navigation")?.querySelectorAll("a.is-active").forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
    root.dataset.activeArchiveRoom = link.dataset.archiveRoom || "contact";
  };
  document.addEventListener("focusin", activateArchiveLink);
  document.addEventListener("pointerover", activateArchiveLink, { passive: true });

  document.addEventListener("DOMContentLoaded", () => {
    let focusPath = "";
    try {
      focusPath = window.sessionStorage.getItem("archive:focus-path") || "";
      window.sessionStorage.removeItem("archive:focus-path");
    } catch {}
    const navigation = performance.getEntriesByType("navigation")[0];
    if (focusPath !== window.location.pathname || navigation?.type === "back_forward") return;
    const main = document.querySelector("main");
    if (main instanceof HTMLElement) {
      main.tabIndex = -1;
      main.focus({ preventScroll: true });
    }
  }, { once: true });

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
  return <script dangerouslySetInnerHTML={{ __html: siteRuntime }} />;
}
