"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { matches } from "../records";
const dateKey = (entry) => entry.date.split("/").reverse().join("");
export function Archive({ entries }) {
  const [query, search] = useState("");
  const [category, select] = useState(0);
  const [limit, show] = useState(6);
  const list = entries
    .filter(
      (item) =>
        (!category || item.isNotice === (category === 2)) &&
        matches(query, item.title, item.category, item.date),
    )
    .sort((a, b) => dateKey(b).localeCompare(dateKey(a)));
  return (
    <section id="kho-tin" className="catalog">
      <div className="catalog-title">
        <h2 className="font-headline text-headline-lg">Kho tin UTH</h2>
        <input
          className="field sm:max-w-sm"
          type="search"
          placeholder="Tìm theo tiêu đề, chủ đề hoặc ngày…"
          aria-label="Tìm trong kho tin UTH"
          value={query}
          onChange={(e) => {
            search(e.target.value);
            show(6);
          }}
        />
      </div>
      <div className="catalog-title">
        <div className="flex flex-wrap gap-2">
          {["Tất cả", "Tin tức", "Thông báo"].map((label, i) => (
            <button
              key={label}
              className="chip"
              aria-pressed={category === i}
              onClick={() => {
                select(i);
                show(6);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <span aria-live="polite">{list.length} kết quả</span>
      </div>
      <div className="course-results">
        {list.slice(0, limit).map((item) => (
          <Link
            key={item.slug}
            className="archive-row"
            prefetch={false}
            href={"/tin-tuc/" + item.slug}
          >
            <span>{item.date || item.category}</span>
            <h3>{item.title}</h3>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        ))}
        {!list.length && (
          <p>
            Không tìm thấy bài phù hợp.{" "}
            <button
              className="underline"
              onClick={() => {
                select(0);
                search("");
              }}
            >
              Xóa bộ lọc
            </button>
          </p>
        )}
      </div>
      {list.length > limit && (
        <button className="primary self-center" onClick={() => show(limit + 6)}>
          Xem thêm ↓
        </button>
      )}
    </section>
  );
}
