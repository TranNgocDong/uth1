"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { matches } from "../records";
import { useSwap } from "../motion";
import { Pager } from "./NewsPager";

const pageSize = 6;

export function Archive({ entries, notices = false }) {
  const [query, search] = useState("");
  const [category, select] = useState("");
  const [page, setPage, results] = useSwap("feed");
  const categories = [...new Set(entries.map((entry) => entry.category))];
  const list = entries.filter(
    (item) =>
      (!category || item.category === category) &&
      matches(query, item.title, item.category, item.date),
  );
  const title = notices ? "Thông báo" : "Kho tin UTH";
  const Heading = notices ? "h1" : "h2";
  const RowTitle = notices ? "h2" : "h3";

  function clear() {
    select("");
    search("");
    setPage(0);
  }

  return (
    <section id={notices ? "kho-thong-bao" : "kho-tin"} className="catalog">
      <div className="catalog-title">
        <Heading className="font-headline text-headline-lg">{title}</Heading>
        <Link
          href={notices ? "/tin-tuc" : "/thong-bao"}
          className="ink text-label-lg"
        >
          {notices ? "Tin tức và sự kiện" : "Thông báo"} →
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_15rem]">
        <input
          className="field"
          type="search"
          placeholder="Tìm theo tiêu đề, chủ đề hoặc ngày…"
          aria-label={notices ? "Tìm thông báo" : "Tìm trong kho tin UTH"}
          value={query}
          onChange={(e) => {
            search(e.target.value);
            setPage(0);
          }}
        />
        <select
          className="field"
          value={category}
          aria-label="Lọc theo chủ đề"
          onChange={(e) => {
            select(e.target.value);
            setPage(0);
          }}
        >
          <option value="">Tất cả chủ đề</option>
          {categories.map((label) => (
            <option key={label} value={label}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="catalog-title">
        <div className="flex items-center gap-4 text-label-lg">
          <span aria-live="polite">{list.length} kết quả</span>
          {(category || query) && (
            <button className="underline" onClick={clear}>
              Xóa bộ lọc
            </button>
          )}
        </div>
        {list.length > pageSize && (
          <Pager
            label={title}
            page={page}
            set={setPage}
            count={Math.ceil(list.length / pageSize)}
          />
        )}
      </div>
      <div className="motion-box" ref={results}>
        <div className="course-results" key={page}>
          {list.slice(page * pageSize, (page + 1) * pageSize).map((item) => (
            <Link
              key={item.slug}
              className="archive-row group"
              prefetch={false}
              href={"/tin-tuc/" + item.slug}
            >
              <span>
                {item.date && (
                  <time
                    className="block"
                    dateTime={item.date.split("/").reverse().join("-")}
                  >
                    {item.date}
                  </time>
                )}
                {item.category}
              </span>
              <RowTitle className="col-start-1 md:col-start-2 group-hover:underline underline-offset-4">
                {item.title}
              </RowTitle>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          ))}
          {!list.length && <p role="status">Không tìm thấy bài phù hợp.</p>}
        </div>
      </div>
    </section>
  );
}
