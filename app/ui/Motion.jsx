"use client";
import { usePathname, useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chapterWheel } from "./chapters";
import Lenis from "lenis";
import { useRef } from "react";
import { ArrowUp } from "lucide-react";
if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, ScrollTrigger);
const reduce = "(prefers-reduced-motion: reduce)";
const aliases = {
  services: "hub-services",
  "tin-tuc": "hub-news",
  "thong-bao": "thong-bao",
};
function targetFor(hash) {
  let id = hash.replace(/^#/, "");
  id = aliases[id] || id;
  if (innerWidth < 768) {
    if (id === "exp-hero" || id === "uth-experience") id = "m-hero";
    if (id.startsWith("topic-"))
      id =
        "m-" +
        ({
          "topic-05": "topic-04",
          "topic-07": "topic-06",
          "topic-08": "topic-06",
        }[id] || id);
    if (
      (id === "hub-news" || id === "thong-bao") &&
      document.querySelector("#m-news")?.offsetWidth
    )
      id = "m-news";
    if (id === "hub-footer" && document.querySelector("#m-experience"))
      return document.querySelector("footer.mobile-only");
    if (id === "hub-services" && document.querySelector("#m-experience"))
      id = "uth-hub";
  }
  return document.getElementById(id);
}
export default function Motion() {
  const path = usePathname(),
    router = useRouter(),
    back = useRef(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      let lenis, transition, step;
      const curtain = document.querySelector("#hub-transition-curtain");
      media.add(
        "(min-width:1024px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
        () => {
          const instance = new Lenis({
            virtualScroll: (input) => (transition ? false : step?.wheel(input)),
            lerp: 0.12,
            smoothWheel: true,
            syncTouch: false,
            autoRaf: false,
          });
          step = chapterWheel(instance);
          lenis = instance;
          const tick = (t) => instance.raf(t * 1000);
          instance.on("scroll", ScrollTrigger.update);
          gsap.ticker.add(tick);
          return () => {
            gsap.ticker.remove(tick);
            step?.cancel();
            step = null;
            instance.destroy();
            lenis = null;
          };
        },
      );
      media.add(
        {
          desktop: "(min-width:1024px)",
          mobile: "(max-width:767px)",
          all: "all",
          reduce,
        },
        ({ conditions: c }) => {
          if (c.reduce) return;
          const small = c.mobile || navigator.hardwareConcurrency <= 4;
          const isMobile = c.mobile;
          const hero = document.querySelector(
            isMobile ? "#m-hero" : "#exp-hero",
          );
          if (hero && scrollY < 10 && !location.hash) {
            const tl = gsap.timeline({
              defaults: { ease: "power3.out", duration: small ? 0.45 : 0.8 },
            });
            tl.from(
              hero.previousElementSibling,
              { opacity: 0.5, y: -10, clearProps: "opacity,transform" },
              0,
            )
              .from(
                hero.querySelector("img"),
                {
                  scale: 1.025,
                  duration: small ? 0.55 : 0.72,
                  clearProps: "transform",
                },
                0,
              )
              .from(
                hero.querySelector("h1"),
                {
                  opacity: 0,
                  y: small ? 14 : 28,
                  duration: 0.45,
                  clearProps: "opacity,transform",
                },
                0.1,
              )
              .from(
                hero.querySelectorAll("p,a,button"),
                {
                  opacity: 0.2,
                  y: 12,
                  stagger: 0.04,
                  clearProps: "opacity,transform",
                },
                0.18,
              );
          }
          const chapters = gsap.utils.toArray(
            (isMobile ? "#m-experience" : "#uth-experience") + " article",
          );

          chapters.forEach((el) => {
            const image = el.querySelector("img");
            const copy = el.querySelectorAll("h2,p");
            // Nothing is hidden at rest. Replay only as a chapter enters the viewport.
            const reveal = gsap.timeline({
              paused: true,
              defaults: { ease: "power2.out", immediateRender: false },
            });
            reveal.fromTo(
              el,
              { opacity: 0.24 },
              { opacity: 1, duration: 0.53, clearProps: "opacity" },
              0,
            );
            if (image)
              reveal.fromTo(
                image,
                { scale: 1.025 },
                { scale: 1, duration: 0.72, clearProps: "transform" },
                0,
              );
            reveal.fromTo(
              copy,
              { opacity: 0, y: small ? 14 : 28 },
              {
                opacity: 1,
                y: 0,
                stagger: 0.04,
                duration: 0.45,
                clearProps: "opacity,transform",
              },
              small ? 0.1 : 0.22,
            );
            const enter = () => {
              if (
                !document.documentElement.hasAttribute("data-turning") &&
                !transition
              )
                reveal.restart();
            };
            ScrollTrigger.create({
              trigger: el,
              start: "top 99%",
              end: "bottom 8%",
              onEnter: enter,
              onEnterBack: enter,
              onLeave: () => reveal.progress(1).pause(),
              onLeaveBack: () => reveal.progress(1).pause(),
            });
          });
          for (const el of document.querySelectorAll(
            "#uth-hub main section,.detail main>section,footer",
          )) {
            if (!el.offsetWidth) continue;
            gsap.from(el, {
              immediateRender: false,
              y: small ? 10 : 22,
              opacity: 0.55,
              duration: small ? 0.36 : 0.64,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "clamp(top 93%)",
                once: true,
                fastScrollEnd: true,
              },
            });
          }
        },
      );
      const scrollToEl = (el, instant = false) => {
        if (!el) return;
        step?.cancel();
        if (lenis)
          lenis.scrollTo(step?.position(el) ?? el, {
            immediate: instant,
            duration: 0.75,
            easing: (t) => 1 - (1 - t) ** 4,
          });
        else
          el.scrollIntoView({
            behavior:
              instant || matchMedia(reduce).matches ? "instant" : "smooth",
          });
      };
      const restore = () => {
        if (location.hash) scrollToEl(targetFor(location.hash), true);
      };
      const initial = requestAnimationFrame(restore);
      const compact = matchMedia("(max-width:767px)");
      compact.addEventListener("change", restore);
      window.addEventListener("hashchange", restore);
      function click(e) {
        const a = e.target.closest(
          "a[href^='#'],[data-back-experience],.return-top",
        );
        if (
          !a ||
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        const returning = a.hasAttribute("data-back-experience");
        const hash = returning || a === back.current ? "#top" : a.hash;
        if (!hash) return;
        e.preventDefault();
        if (transition) return;
        step?.cancel();
        const change = returning || a.hasAttribute("data-launch-hub");
        const go = () => {
          if (returning && path !== "/") {
            router.push("/");
            return;
          }
          const el = targetFor(hash);
          if (!el) return;
          if (location.hash !== hash) history.pushState(null, "", hash);
          scrollToEl(el, change);
          if (change) {
            el.tabIndex = -1;
            el.focus({ preventScroll: true });
          }
        };
        if (!change || matchMedia(reduce).matches) {
          go();
          return;
        }
        curtain.hidden = false;
        curtain.querySelector("#curtain-title").textContent = returning
          ? "Quay lại UTH Experience"
          : innerWidth < 768
            ? "Đang mở UTH Hub"
            : "Đang mở không gian UTH Hub";
        transition = gsap
          .timeline({
            onComplete: () => {
              curtain.hidden = true;
              transition = null;
            },
          })
          .fromTo(
            curtain,
            { opacity: 1, clipPath: "circle(0% at 50% 50%)" },
            {
              clipPath: "circle(73% at 50% 50%)",
              duration: 0.41,
              ease: "power3.inOut",
            },
            0,
          )
          .fromTo(
            "#curtain-crest",
            { scale: 0.68, opacity: 0 },
            { scale: 1, opacity: 1, ease: "power3.out", duration: 0.35 },
            0.22,
          )
          .fromTo(
            "#curtain-line div",
            { scaleX: 0, transformOrigin: "left" },
            { scaleX: 1, duration: 0.55, ease: "power1.inOut" },
            0.14,
          )
          .call(go, [], 0.42)
          .to(
            "#curtain-crest",
            { scale: 3.1, opacity: 0, duration: 0.41, ease: "power2.in" },
            0.7,
          )
          .to(
            curtain,
            { opacity: 0, ease: "power2.inOut", duration: 0.41 },
            0.7,
          );
      }
      const update = () =>
        back.current?.toggleAttribute("data-active", scrollY > 560);
      update();
      document.addEventListener("click", click);
      window.addEventListener("popstate", restore);
      if (back.current)
        window.addEventListener("scroll", update, { passive: true });
      return () => {
        cancelAnimationFrame(initial);
        compact.removeEventListener("change", restore);
        window.removeEventListener("hashchange", restore);
        transition?.kill();
        curtain.hidden = true;
        media.revert();
        document.removeEventListener("click", click);
        window.removeEventListener("popstate", restore);
        window.removeEventListener("scroll", update);
      };
    },
    { dependencies: [path, router], revertOnUpdate: true },
  );
  if (path === "/") return null;
  return (
    <button ref={back} className="return-top" aria-label="Quay về đầu trang">
      <ArrowUp size={21} />
    </button>
  );
}
