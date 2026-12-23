"use client";
import { Brand } from "./Brand";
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
      <div id="curtain-crest">
        <Brand />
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
