"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { news, notices } from "../records";
import { useSwap } from "../motion";
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);
function Pager({ page, set, count, label, compact }) {
  const from = Math.min(
    Math.max(0, page - (compact ? 0 : 1)),
    Math.max(0, count - (compact ? 2 : 4)),
  );
  return (
    <div
      className="news-pager flex gap-1 items-center"
      role="group"
      aria-label={label}
    >
      {from > 0 && (
        <button
          className="page-number"
          aria-label={label + " trang trước"}
          onClick={() => set(page - 1)}
        >
          ‹
        </button>
      )}
      {Array.from(
        { length: Math.min(count, compact ? 2 : 4) },
        (_, i) => from + i,
      ).map((i) => (
        <button
          className="page-number"
          key={i}
          aria-pressed={page === i}
          onClick={() => set(i)}
        >
          {i + 1}
        </button>
      ))}
      {from + (compact ? 2 : 4) < count && (
        <button
          className="page-number"
          aria-label={label + " trang sau"}
          onClick={() => set(page + 1)}
        >
          ›
        </button>
      )}
    </div>
  );
}
function Notices({ full }) {
  const [page, set, ref] = useSwap("feed");
  return (
    <aside
      id="thong-bao"
      className="surface-low border border-light-outline-variant p-5 rounded-xl flex flex-col gap-2"
    >
      <Link href="/tin-tuc#thong-bao" className="eyebrow">
        {full ? "THÔNG BÁO CHÍNH THỨC" : "THÔNG BÁO MỚI"}
      </Link>
      {full && (
        <h2 className="font-headline text-headline-md">
          Văn bản &amp; Kế hoạch
        </h2>
      )}
      <div className="motion-box" ref={ref} aria-live="polite">
        <ul
          key={page}
          className="divide-y divide-light-outline-variant text-body-md"
        >
          {notices.slice(page * 3, page * 3 + 3).map(([label, url, date]) => (
            <li className={full ? "py-2" : "py-3"} key={url}>
              <a href={url} className={full ? "" : "line-clamp-3"}>
                {!full && date && (
                  <>
                    <strong>{date}/2026</strong> —{" "}
                  </>
                )}
                {full && date && (
                  <span className="font-mono text-mono-md">{date}/2026 — </span>
                )}
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {full && (
        <>
          <Pager
            label="Thông báo mới"
            count={Math.ceil(notices.length / 3)}
            page={page}
            set={set}
          />
          <a href="https://ut.edu.vn/thong-bao-moi-2/">Xem thêm</a>
        </>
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
    <a href={url} className="news-card card overflow-hidden flex flex-col">
      <Photo entry={entry} />
      <div className="news-copy p-5 flex flex-col gap-2 flex-1">
        <span className="eyebrow">{date}</span>
        <h3
          className={
            compact && summary ? "text-title-md line-clamp-2" : "text-title-md"
          }
        >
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
          Đọc bài <span aria-hidden="true">↗</span>
        </span>
      </div>
    </a>
  );
}
export function Feeds({ full = false }) {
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
            <a href={news[0][1]} className="primary">
              Đọc toàn văn →
            </a>
          </div>
        </section>
      )}
      <section id="hub-news" className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-4 items-end justify-between">
          <Link href="/tin-tuc">
            {!full && (
              <span className="eyebrow">
                TIN TỨC – SỰ KIỆN &amp; THÔNG BÁO MỚI
              </span>
            )}
            <h2 className="font-headline text-headline-lg">
              {full ? "Tin tức – Sự kiện mới nhất" : "Cập nhật hoạt động UTH"}
            </h2>
          </Link>
          <Pager
            compact={!full}
            label="Tin tức – Sự kiện"
            page={page}
            set={set}
            count={count}
          />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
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
            <Link
              className="news-all ink text-label-lg"
              href={full ? "https://ut.edu.vn/tin-tuc-su-kien-1/" : "/tin-tuc"}
            >
              {full
                ? "Tin tức trên website trường"
                : "Tất cả tin tức và thông báo"}{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <Notices full={full} />
        </div>
      </section>
    </>
  );
}
