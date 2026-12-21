"use client";
import { useState } from "react";
import { normalize, directoryLabels, units } from "../records";
import { admissions, services } from "../content";
import { useSwap } from "../motion";
import programs from "./programs.json";
function Filters({ items, active, set }) {
  return (
    <div className="flex flex-wrap gap-1">
      {items.map((n, i) => (
        <button
          className="chip"
          key={n}
          aria-pressed={i === active}
          onClick={() => set(i)}
        >
          {n}
        </button>
      ))}
    </div>
  );
}
export function Units() {
  const [term, query] = useState("");
  const [tab, set, ref] = useSwap("units");
  const list = units.filter(
    ({ title, category }) =>
      (!tab || tab === category + 1) &&
      normalize(title).includes(normalize(term)),
  );
  return (
    <section className="flex flex-col gap-5">
      <div className="flex justify-between items-end gap-4 flex-wrap">
        <div>
          <span className="eyebrow">CƠ CẤU TỔ CHỨC TRƯỜNG ĐH GTVT TP.HCM</span>
          <h1 className="font-display text-display-md">
            Danh bạ 31 Đơn vị trực thuộc
          </h1>
        </div>
        <input
          aria-label="Tìm tên đơn vị"
          id="unit-search"
          className="field max-w-sm !rounded-full"
          type="search"
          placeholder="Tìm tên Viện, Khoa, Phòng, Trung tâm..."
          value={term}
          onChange={(e) => query(e.target.value)}
        />
      </div>
      <Filters
        items={["Tất cả (31)", ...directoryLabels]}
        active={tab}
        set={set}
      />
      <div className="motion-box" ref={ref}>
        <div
          key={tab}
          id="units-grid"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {list.map(({ title, url, category }) => (
            <a
              key={title}
              className="card unit-card p-5 flex flex-col gap-2"
              href={url}
            >
              <span className="eyebrow uppercase">
                {directoryLabels[category]}
              </span>
              <h2 className="text-title-lg">{title}</h2>
              <span className="text-label-sm ink mt-auto">
                {new URL(url).hostname}
              </span>
            </a>
          ))}
          {!list.length && <p>Không tìm thấy kết quả phù hợp.</p>}
        </div>
      </div>
    </section>
  );
}
export function Programs() {
  const [tab, set, ref] = useSwap("programs");
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <span className="eyebrow">HỆ THỐNG ĐÀO TẠO ĐA TRÌNH ĐỘ</span>
          <h2 className="font-headline text-headline-lg">
            Danh mục ngành &amp; chương trình đào tạo
          </h2>
        </div>
        <Filters
          items={[
            "Tất cả hệ",
            "Đại học chính quy",
            "Sau đại học",
            "Liên kết quốc tế",
          ]}
          active={tab}
          set={set}
        />
      </div>
      <div className="motion-box" ref={ref}>
        <div key={tab} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {programs
            .filter(
              ([level]) =>
                !tab || level === ["", "daihoc", "saudaihoc", "quocte"][tab],
            )
            .map(([level, code, name, desc, note, duration]) => (
              <a
                key={name}
                href={
                  level === "daihoc"
                    ? admissions
                    : services[level === "saudaihoc" ? 9 : 11][1]
                }
                className="card p-6 flex flex-col gap-2"
              >
                <span className="eyebrow">{code}</span>
                <h3 className="text-title-lg">{name}</h3>
                <p className="muted text-body-md">{desc}</p>
                <div className="mt-auto pt-3 border-t border-light-outline-variant flex justify-between gap-2 text-label-sm">
                  <span>{note}</span>
                  <span className="ink">{duration}</span>
                </div>
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}
