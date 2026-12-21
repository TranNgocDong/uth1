"use client";
import Link from "next/link";
import { news, notices } from "../records";
import { useSwap } from "../motion";
function Pager({ page, set, count, label, compact }) {
  const from = Math.min(
    Math.max(0, page - (compact ? 0 : 1)),
    Math.max(0, count - (compact ? 2 : 4)),
  );
  return (
    <div className="flex gap-1 items-center" aria-label={label}>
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
      {!compact && from + 4 < count && (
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
      <div className="motion-box" ref={ref}>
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
function Card({ entry: [label, url, img, date, summary], compact, textOnly }) {
  if (textOnly)
    return (
      <a href={url} className="card flex flex-col gap-gutter-xs p-6">
        <span className="eyebrow tabular-nums">{date}</span>
        <h3 className="text-title-lg">{label}</h3>
        <p className="muted text-body-md">{summary}</p>
      </a>
    );
  return (
    <a href={url} className="card overflow-hidden flex flex-col">
      {img && (
        <img
          src={img}
          alt=""
          loading="lazy"
          className="w-full h-44 object-cover"
        />
      )}
      <div className="p-5 flex flex-col gap-1">
        {date && <span className="eyebrow">{date}</span>}
        <h3
          className={compact ? "text-title-md line-clamp-2" : "text-title-md"}
        >
          {label}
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
      </div>
    </a>
  );
}
export function Feeds({ full = false }) {
  const [page, set, ref] = useSwap("feed");
  const list = full ? news.slice(1) : news;
  const textOnly = !full && page === 1;
  return (
    <>
      {full && (
        <section className="card grid lg:grid-cols-2 gap-6 p-6 items-center">
          <img
            src={news[0][2]}
            className="rounded-lg w-full h-72 object-cover"
            alt=""
          />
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
      <section
        id="hub-news"
        className={"flex flex-col gap-6 " + (full ? "" : "desktop-only")}
      >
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
            count={full ? Math.ceil(list.length / 2) : 2}
          />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div
            className={
              textOnly ? "motion-box md:col-span-3" : "motion-box md:col-span-2"
            }
            ref={ref}
          >
            <div key={page} className="grid sm:grid-cols-2 gap-6">
              {list.slice(page * 2, page * 2 + 2).map((entry) => (
                <Card
                  key={entry[1]}
                  entry={entry}
                  compact={!full}
                  textOnly={textOnly}
                />
              ))}
            </div>
            {full && (
              <a
                className="block mt-4"
                href="https://ut.edu.vn/tin-tuc-su-kien-1/"
              >
                Xem thêm
              </a>
            )}
          </div>
          {!textOnly && <Notices full={full} />}
        </div>
      </section>
      {!full && (
        <section
          className="mobile-only mx-4 mb-6 flex flex-col gap-2"
          id="m-news"
        >
          <Link href="/tin-tuc" className="eyebrow">
            TIN TỨC &amp; THÔNG BÁO
          </Link>
          {[news[0], notices[0]].map(([n, u], i) => (
            <a key={u} className="card p-4 flex flex-col gap-1" href={u}>
              <span className="eyebrow tabular-nums">
                {i ? notices[0][2] + "/2026" : news[0][3].split(" · ")[0]}
              </span>
              <h3 className="text-title-md line-clamp-2">{n}</h3>
            </a>
          ))}
        </section>
      )}
    </>
  );
}
