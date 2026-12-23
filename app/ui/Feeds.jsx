"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { news, articlePath } from "../records";
import { useSwap } from "../motion";
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);
function Pager({ page, set, count, label }) {
  return (
    <div
      className="news-pager flex gap-2 items-center"
      role="group"
      aria-label={label}
    >
      <button
        className="circle"
        disabled={!page}
        aria-label={label + " trang trước"}
        onClick={() => set(page - 1)}
      >
        <ChevronLeft size={17} />
      </button>
      <span aria-live="polite">
        {page + 1} / {count}
      </span>
      <button
        className="circle"
        disabled={page === count - 1}
        aria-label={label + " trang sau"}
        onClick={() => set(page + 1)}
      >
        <ChevronRight size={17} />
      </button>
    </div>
  );
}
function Notices({ full, notices }) {
  const [page, set, ref] = useSwap("feed");
  return (
    <aside id="thong-bao">
      <h3>
        <Link href="/tin-tuc#thong-bao">Thông báo mới</Link>
      </h3>
      <div className="motion-box" ref={ref} aria-live="polite">
        <ul key={page}>
          {notices.slice(page * 3, page * 3 + 3).map(([label, url, date]) => (
            <li key={url}>
              <Link href={articlePath(url)}>
                {date && (
                  <time dateTime={date.split("/").reverse().join("-")}>
                    {date.slice(0, 2)}
                    <small>{date.slice(3)}</small>
                  </time>
                )}
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {full ? (
        <Pager
          label="Thông báo mới"
          count={Math.ceil(notices.length / 3)}
          page={page}
          set={set}
        />
      ) : (
        <Link href="/tin-tuc#thong-bao" className="news-all">
          Tất cả thông báo <span>→</span>
        </Link>
      )}
    </aside>
  );
}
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
function Card({ entry, compact }) {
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
        {summary && (
          <p
            className={
              compact ? "muted text-body-md line-clamp-2" : "muted text-body-md"
            }
          >
            {summary}
          </p>
        )}
        <span className="news-more text-label-sm">
          Đọc bài <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
export function Feeds({ full = false, notices }) {
  const [page, set, ref] = useSwap("news");
  const list = full ? news.slice(1) : news;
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
      {full && (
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
      )}
      <section id="hub-news" className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-4 items-end justify-between">
          <Link href="/tin-tuc">
            <h2 className="font-headline text-headline-lg">
              Tin tức và sự kiện
            </h2>
          </Link>
          <Pager
            label="Tin tức – Sự kiện"
            page={page}
            set={set}
            count={count}
          />
        </div>
        <div className="news-layout">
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
                  <Card key={entry[1]} entry={entry} compact={!full} />
                ))}
              </div>
            </div>
            {!full && (
              <Link href="/tin-tuc" className="news-all">
                Tất cả tin tức <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
          <Notices full={full} notices={notices} />
        </div>
      </section>
    </>
  );
}
