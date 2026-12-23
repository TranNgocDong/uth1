"use client";
import { useLayoutEffect, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";

export function Curtain() {
  const router = useRouter();
  const path = usePathname();
  const cover = useRef(null);
  const pending = useRef(null);

  // The layout persists across routes. Uncover the new page only after it mounts.
  useLayoutEffect(() => {
    const run = pending.current;
    if (!run || path !== run.to) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("top")?.focus({ preventScroll: true });
    run.timeline.play();
  }, [path]);

  useEffect(() => {
    const el = cover.current;
    function clear() {
      clearTimeout(pending.current?.timeout);
      pending.current?.timeline.kill();
      pending.current = null;
      el.hidden = true;
    }
    function navigate(e) {
      const a = e.target.closest("a[data-launch-hub],a[data-back-experience]");
      if (
        !a ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey
      )
        return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (pending.current) return;
      const to = a.pathname;
      el.hidden = false;
      el.querySelector("#curtain-title").textContent =
        to === "/" ? "Quay lại UTH Experience" : "Đang mở UTH Hub";
      const crest = el.querySelector("#curtain-crest");
      const timeline = gsap
        .timeline({ onComplete: clear })
        .fromTo(
          el,
          { opacity: 1, clipPath: "circle(0% at 50% 50%)" },
          {
            clipPath: "circle(73% at 50% 50%)",
            duration: 0.41,
            ease: "power3.inOut",
          },
          0,
        )
        .fromTo(
          crest,
          { scale: 0.68, opacity: 0 },
          { scale: 1, opacity: 1, ease: "power3.out", duration: 0.35 },
          0.18,
        )
        .addPause(0.45, () => router.push(to, { scroll: false }))
        .to(
          crest,
          { scale: 3.1, opacity: 0, duration: 0.41, ease: "power2.in" },
          0.62,
        )
        .to(el, { opacity: 0, ease: "power2.inOut", duration: 0.41 }, 0.62);
      pending.current = { timeline, to, timeout: setTimeout(clear, 6000) };
    }
    document.addEventListener("click", navigate);
    window.addEventListener("popstate", clear);
    return () => {
      clear();
      document.removeEventListener("click", navigate);
      window.removeEventListener("popstate", clear);
    };
  }, [router]);
  return (
    <div
      ref={cover}
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-light-primary-container text-light-on-primary flex flex-col items-center justify-center gap-gutter-md"
      hidden
      id="hub-transition-curtain"
    >
      <div
        className="w-20 h-20 rounded-2xl bg-accent text-light-on-tertiary-container flex items-center justify-center shadow-2xl"
        id="curtain-crest"
      >
        <svg className="w-12 h-12" fill="none" viewBox="0 0 36 36">
          <path
            d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
            stroke="currentColor"
            strokeWidth="2.4"
          ></path>
          <path
            d="M11 13H25M18 13V25M13 21C15.5 23.5 20.5 23.5 23 21"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.4"
          ></path>
        </svg>
      </div>
      <div className="flex flex-col items-center gap-gutter-xs text-center px-6">
        <span
          className="font-mono text-mono-md text-accent tracking-widest uppercase"
          id="curtain-kicker"
        >
          UTH · TWO EXPERIENCES
        </span>
        <p
          className="font-headline text-headline-lg text-light-on-primary"
          id="curtain-title"
        >
          Đang mở không gian UTH Hub
        </p>
      </div>
    </div>
  );
}
