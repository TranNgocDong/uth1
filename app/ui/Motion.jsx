"use client";
import { usePathname, useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createStory } from "./chapters";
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
      let lenis, transition, story;
      const curtain = document.querySelector("#hub-transition-curtain");
      media.add(
        "(min-width:1024px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
        () => {
          const instance = new Lenis({
            virtualScroll: () => !transition,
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
      media.add(
        {
          mobile: "(width < 768px)",
          roomy:
            "(min-height:560px) and (min-width:1024px), (min-height:650px) and (min-width:768px), (min-height:535px) and (width < 768px)",
          all: "all",
          reduce,
        },
        ({ conditions: c }) => {
          if (c.reduce) return;
          const small = c.mobile || navigator.hardwareConcurrency <= 4;
          const intro = document.querySelector(
            c.mobile ? "#m-experience" : "#uth-experience",
          );
          if (intro && c.roomy) story = createStory(intro);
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
          return () => {
            story?.destroy();
            story = null;
          };
        },
      );
      const scrollToEl = (el, instant = false) => {
        if (!el) return;
        const destination = story?.position(el);
        if (destination !== undefined) {
          if (lenis) lenis.scrollTo(destination, { immediate: true });
          else window.scrollTo({ top: destination, behavior: "instant" });
          ScrollTrigger.update();
        } else if (lenis)
          lenis.scrollTo(el, {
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
      const compact = matchMedia("(width < 768px)");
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
