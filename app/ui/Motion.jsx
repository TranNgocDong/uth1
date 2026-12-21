"use client";
import { usePathname, useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useLayoutEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, ScrollTrigger);
const reduce = "(prefers-reduced-motion: reduce)";

// This layer stays mounted across App Router navigations.
function TourCurtain({ path }) {
  const cover = useRef(null),
    running = useRef(null),
    router = useRouter();
  useLayoutEffect(() => {
    const state = running.current;
    if (!state || path === state.from) return;
    const el = cover.current;
    const tl = state.tl;
    tl.to(
      el.firstChild,
      { scale: 3.1, duration: 0.48, ease: "power3.in" },
      0.62,
    )
      .to(el, { opacity: 0, duration: 0.38, ease: "power2.inOut" }, 0.73)
      .call(state.close);
  }, [path]);
  useEffect(() => {
    const el = cover.current;
    function switchPage(e) {
      const link = e.target.closest("a[data-tour-switch]");
      if (
        !link ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        matchMedia(reduce).matches
      )
        return;
      e.preventDefault();
      if (running.current) return;
      const tl = gsap.timeline();
      el.hidden = false;
      const close = () => {
        tl.kill();
        clearTimeout(timeout);
        el.hidden = true;
        running.current = null;
      };
      const timeout = setTimeout(close, 3500);
      running.current = { tl, close, from: location.pathname };
      tl.fromTo(
        el,
        { clipPath: "circle(0% at 50% 50%)", opacity: 1 },
        {
          clipPath: "circle(73% at 50% 50%)",
          duration: 0.41,
          ease: "power3.inOut",
        },
        0,
      )
        .fromTo(
          el.firstChild,
          { opacity: 0, scale: 0.68 },
          { opacity: 1, scale: 1, ease: "power2.out", duration: 0.35 },
          0.23,
        )
        .call(() => router.push(link.getAttribute("href")), [], 0.42);
    }
    document.addEventListener("click", switchPage, true);
    return () => {
      document.removeEventListener("click", switchPage, true);
      running.current?.close();
    };
  }, [router]);
  return (
    <div ref={cover} id="tour-curtain" hidden aria-hidden="true">
      <span>UTH</span>
    </div>
  );
}

export default function Motion() {
  const path = usePathname(),
    back = useRef(null);
  useGSAP(
    () => {
      if (path === "/") return;
      const media = gsap.matchMedia();
      let lenis;
      media.add(
        "(min-width:1024px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
        () => {
          const instance = new Lenis({
            lerp: 0.12,
            smoothWheel: true,
            syncTouch: false,
            autoRaf: false,
          });
          lenis = instance;
          const tick = (t) => instance.raf(t * 1000);
          instance.on("scroll", ScrollTrigger.update);
          gsap.ticker.add(tick);
          return () => {
            gsap.ticker.remove(tick);
            instance.destroy();
            lenis = null;
          };
        },
      );
      media.add("(prefers-reduced-motion:no-preference)", () => {
        for (const el of document.querySelectorAll(
          ".tour-portal>section,.detail main>section,footer",
        )) {
          if (!el.offsetWidth || el.getBoundingClientRect().top < innerHeight)
            continue;
          gsap.from(el, {
            y: 16,
            opacity: 0.65,
            duration: 0.48,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "clamp(top 98%)",
              once: true,
              fastScrollEnd: true,
            },
          });
        }
      });
      const go = (hash, immediate = false) => {
        const el = document.getElementById(hash.slice(1));
        if (!el) return;
        if (lenis)
          lenis.scrollTo(el, {
            immediate,
            duration: 0.76,
            easing: (t) => 1 - (1 - t) ** 4,
          });
        else
          el.scrollIntoView({
            behavior:
              immediate || matchMedia(reduce).matches ? "instant" : "smooth",
          });
      };
      const restore = () => {
        if (location.hash) go(location.hash, true);
      };
      const initial = requestAnimationFrame(restore);
      function click(e) {
        const anchor = e.target.closest("a[href^='#'],.return-top");
        if (
          !anchor ||
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        const hash = anchor === back.current ? "#top" : anchor.hash;
        if (!hash || !document.getElementById(hash.slice(1))) return;
        e.preventDefault();
        if (location.hash !== hash) {
          const oldURL = location.href;
          history.pushState(null, "", hash);
          window.dispatchEvent(
            new HashChangeEvent("hashchange", {
              oldURL,
              newURL: location.href,
            }),
          );
        }
        go(hash);
      }
      const update = () =>
        back.current?.toggleAttribute("data-active", scrollY > 560);
      update();
      document.addEventListener("click", click);
      window.addEventListener("popstate", restore);
      window.addEventListener("scroll", update, { passive: true });
      return () => {
        cancelAnimationFrame(initial);
        media.revert();
        document.removeEventListener("click", click);
        window.removeEventListener("popstate", restore);
        window.removeEventListener("scroll", update);
      };
    },
    { dependencies: [path], revertOnUpdate: true },
  );
  return (
    <>
      <TourCurtain path={path} />
      {path !== "/" && (
        <button
          ref={back}
          className="return-top"
          aria-label="Quay về đầu trang"
        >
          <ArrowUp size={21} />
        </button>
      )}
    </>
  );
}
