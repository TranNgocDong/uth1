"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Pager } from "./NewsPager";
import { news, articlePath } from "../records";
import { useSwap } from "../motion";
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);
function Photo({ entry: [, , src, , , alt, cover], lead = false }) {
  const image = useRef(null);
  useGSAP(
    () => {
      if (!image.current) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const el = image.current;
        gsap.fromTo(
          el,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.45,
            },
          },
        );
      });
      return () => media.revert();
    },
    { dependencies: [src], revertOnUpdate: true },
  );
  if (!src)
    return cover ? (
      <span className="news-window date-cover" aria-hidden="true">
        {cover}
      </span>
    ) : null;
  return (
    <span className={lead ? "news-window news-lead" : "news-window"}>
      <img
        ref={image}
        src={src}
        alt={alt || ""}
        loading={lead ? "eager" : "lazy"}
      />
    </span>
  );
}
function Card({ entry }) {
  const [label, url, , date, summary] = entry;
  return (
    <Link
      href={articlePath(url)}
      className="news-card card overflow-hidden flex flex-col"
    >
      <Photo entry={entry} />
      <div className="news-copy p-5 flex flex-col gap-2 flex-1">
        <span className="eyebrow">{date}</span>
        <h3 className="text-title-md">
          <span>{label}</span>
        </h3>
        {summary && <p className="muted text-body-md">{summary}</p>}
        <span className="news-more text-label-sm">
          Đọc bài <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
export function Feeds() {
  const [page, set, ref] = useSwap("news");
  const list = news.slice(1);
  const count = Math.ceil(list.length / 2);
  const touch = useRef(null);
  function swipe(event) {
    const start = touch.current;
    touch.current = null;
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    if (Math.abs(dx) > Math.max(60, 1.6 * Math.abs(dy))) {
      const next = page - Math.sign(dx);
      if (next >= 0 && next < count) set(next);
    }
  }
  return (
    <>
      <section className="lead-story card grid lg:grid-cols-2 gap-6 p-6 items-center">
        <Photo entry={news[0]} lead />
        <div className="flex flex-col items-start gap-3">
          <span className="eyebrow">{news[0][3]}</span>
          <h1 className="font-display text-headline-lg">{news[0][0]}</h1>
          <p>{news[0][4]}</p>
          <Link href={articlePath(news[0][1])} className="primary">
            Đọc bài →
          </Link>
          <a className="ink text-label-lg" href="#kho-tin">
            Tìm trong kho tin ↓
          </a>
        </div>
      </section>
      <section id="hub-news" className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-4 items-end justify-between">
          <h2 className="font-headline text-headline-lg">Tin tức và sự kiện</h2>
          <Pager
            label="Tin tức – Sự kiện"
            page={page}
            set={set}
            count={count}
          />
        </div>
        <div className="feed-list">
          <div
            className="motion-box"
            ref={ref}
            aria-live="polite"
            onTouchStart={(e) => {
              touch.current = e.touches.length === 1 ? e.touches[0] : null;
            }}
            onTouchCancel={() => {
              touch.current = null;
            }}
            onTouchEnd={swipe}
          >
            <div key={page} className="grid sm:grid-cols-2 gap-6">
              {list.slice(page * 2, page * 2 + 2).map((entry) => (
                <Card key={entry[1]} entry={entry} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
