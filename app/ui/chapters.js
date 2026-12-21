// Keep the Stitch document in normal flow. Resolve stops at gesture time so
// changing the window size or font size never makes a chapter unreachable.
function chapterStops(intro, hub) {
  const header = intro.querySelector("header").offsetHeight;
  const top = header + 16;
  const room = innerHeight - top - 16;
  const hero = intro.querySelector("#exp-hero");
  const stops = [{ y: 0, section: hero }];
  function range(section, from, to) {
    stops.push({ y: from, section });
    const distance = to - from;
    const pages = Math.ceil(distance / Math.max(150, room * 0.82));
    for (let i = 1; i <= pages; i++)
      stops.push({ y: from + (distance * i) / pages, section });
  }
  const heroEnd = hero.getBoundingClientRect().bottom + scrollY - innerHeight;
  if (heroEnd > header + 24)
    range(hero, Math.min(heroEnd, room * 0.75), heroEnd);
  for (const section of intro.querySelectorAll("article")) {
    const rect = section.getBoundingClientRect();
    const start = rect.top + scrollY - top;
    if (rect.height > room) range(section, start, start + rect.height - room);
    else stops.push({ y: start - (room - rect.height) / 2, section });
  }
  stops.push({ y: hub.getBoundingClientRect().top + scrollY });
  return stops;
}

export function chapterWheel(lenis) {
  const intro = document.getElementById("uth-experience");
  const hub = document.getElementById("uth-hub");
  if (!intro || !hub) return;
  let delta = 0,
    lastWheel = 0,
    lastStep = -Infinity,
    active = null;

  function cancel() {
    active?.skipTransition();
    active = null;
  }

  function move(from, to) {
    // Cross-fade the two scroll positions, with independent timing for copy.
    // Never snapshot a tall chapter while the reader is paging through it.
    if (
      !document.startViewTransition ||
      !from ||
      !to.section ||
      from === to.section
    ) {
      lenis.scrollTo(to.y, { duration: 0.72, easing: (t) => 1 - (1 - t) ** 4 });
      return;
    }
    function copy(section) {
      return (
        section.querySelector("h1")?.closest(".grid") ??
        section.querySelector("h2").parentElement
      );
    }
    const outgoing = copy(from);
    const incoming = copy(to.section);
    const root = document.documentElement;
    root.dataset.turning = "";
    outgoing.style.viewTransitionName = "uth-out";
    const change = document.startViewTransition(() => {
      outgoing.style.viewTransitionName = "";
      if (active !== change) return;
      lenis.scrollTo(to.y, { immediate: true });
      incoming.style.viewTransitionName = "uth-in";
    });
    active = change;
    change.finished.finally(() => {
      outgoing.style.viewTransitionName = "";
      incoming.style.viewTransitionName = "";
      delete root.dataset.turning;
      if (active === change) active = null;
    });
  }

  function wheel({ event, deltaX, deltaY }) {
    if (
      event.type !== "wheel" ||
      event.ctrlKey ||
      event.shiftKey ||
      Math.abs(deltaX) > Math.abs(deltaY) ||
      !deltaY ||
      event.target.closest?.("[data-lenis-prevent],input,textarea,select") ||
      !intro.offsetWidth
    )
      return true;
    if (document.querySelector("dialog[open]")) return false;
    const now = performance.now();
    const rest = now - lastWheel;
    lastWheel = now;
    if (rest > 160 || delta * deltaY < 0) delta = 0;
    const inFlight =
      active ||
      now - lastStep < 660 ||
      (rest < 100 && now - lastStep < 1050 && Math.abs(deltaY) < 35);
    const hubTop = hub.getBoundingClientRect().top;
    if (!inFlight && hubTop <= 2 && (deltaY > 0 || hubTop < -2)) return true;
    if (!event.cancelable) return false;
    event.preventDefault();
    if (inFlight) return false;
    delta += deltaY;
    if (Math.abs(delta) < 32) return false;
    const stops = chapterStops(intro, hub);
    const from = stops.find((s) => Math.abs(s.y - scrollY) < 6);
    const to =
      delta > 0
        ? stops.find((s) => s.y > scrollY + 6)
        : stops.reverse().find((s) => s.y < scrollY - 6);
    delta = 0;
    if (to) {
      lastStep = now;
      move(from?.section, to);
    }
    return false;
  }
  function position(section) {
    if (!intro.contains(section) || !section.matches("article")) return section;
    return (
      chapterStops(intro, hub).find((stop) => stop.section === section)?.y ??
      section
    );
  }
  return { wheel, cancel, position };
}
