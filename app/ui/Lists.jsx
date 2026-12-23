"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { matches, directoryLabels, units } from "../records";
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
  return (
    <Suspense fallback={<DirectoryCards initial={0} />}>
      <DirectoryQuery />
    </Suspense>
  );
}
function DirectoryQuery() {
  const group = Number(useSearchParams().get("nhom"));
  const initial = [1, 2, 3].includes(group) ? group : 0;
  return <DirectoryCards key={initial} initial={initial} />;
}
function DirectoryCards({ initial }) {
  const [term, query] = useState("");
  const [tab, set, ref] = useSwap("units", initial);
  const list = units.filter(
    ({ title, category, description, phone, email }) =>
      (!tab || tab === category + 1) &&
      matches(term, title, description, phone, email),
  );
  return (
    <section className="flex flex-col gap-5">
      <div className="flex justify-between items-end gap-4 flex-wrap">
        <div>
          <span className="eyebrow">CƠ CẤU TỔ CHỨC TRƯỜNG ĐH GTVT TP.HCM</span>
          <h1 className="font-display text-display-md">
            Danh bạ 31 đơn vị UTH
          </h1>
        </div>
        <input
          aria-label="Tìm đơn vị hoặc dịch vụ"
          id="unit-search"
          className="field max-w-sm !rounded-full"
          type="search"
          placeholder="Tìm đơn vị hoặc việc cần hỗ trợ…"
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
          {list.map(
            ({
              id,
              title,
              url,
              category,
              description,
              phone,
              email,
              source,
            }) => (
              <article
                key={id}
                id={id}
                className="card unit-card p-5 flex flex-col gap-3"
              >
                <span className="eyebrow uppercase">
                  {directoryLabels[category]}
                </span>
                <h2 className="text-title-lg">
                  <a
                    className="ink flex items-start justify-between gap-2"
                    href={url}
                  >
                    {title}{" "}
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 mt-1.5"
                      aria-hidden="true"
                    />
                  </a>
                </h2>
                <p className="text-body-md muted">{description}</p>
                <div className="unit-links text-label-lg ink flex flex-wrap gap-x-4 gap-y-2 mt-auto">
                  {phone && (
                    <a href={"tel:" + phone.replace(/\D/g, "")}>
                      <Phone aria-hidden="true" size={15} />
                      {phone}
                    </a>
                  )}
                  {email && (
                    <a href={"mailto:" + email}>
                      <Mail aria-hidden="true" size={15} />
                      {email}
                    </a>
                  )}
                  <a className="w-full text-label-sm muted" href={source}>
                    Xem thông tin tại {new URL(source).hostname} ↗
                  </a>
                </div>
              </article>
            ),
          )}
          {!list.length && (
            <p className="col-span-full">
              Không tìm thấy đơn vị phù hợp.{" "}
              <button
                className="underline"
                onClick={() => {
                  query("");
                  set(0);
                }}
              >
                Xem tất cả đơn vị
              </button>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
export function Programs() {
  const [tab, set, ref] = useSwap("programs");
  const [term, query] = useState("");
  const list = programs.filter(
    ([level, code, name, desc, note]) =>
      (!tab || level === ["", "daihoc", "saudaihoc", "quocte"][tab]) &&
      matches(term, code, name, desc, note),
  );
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <span className="eyebrow">TÌM HIỂU NGÀNH HỌC</span>
          <h2 className="font-headline text-headline-lg">
            Chương trình tiêu biểu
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
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <input
          value={term}
          type="search"
          placeholder="Tìm tên ngành hoặc mã xét tuyển…"
          aria-label="Tìm tên ngành hoặc mã xét tuyển"
          onChange={(e) => query(e.target.value)}
          className="field sm:max-w-sm"
        />
        <span className="text-label-lg muted" aria-live="polite">
          {list.length} / {programs.length} chương trình
        </span>
      </div>
      <div className="motion-box" ref={ref}>
        <div key={tab} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {!list.length && (
            <p className="col-span-full">
              Không có kết quả trong danh sách tiêu biểu.{" "}
              <button
                className="underline"
                onClick={() => {
                  query("");
                  set(0);
                }}
              >
                Xóa bộ lọc
              </button>
            </p>
          )}
          {list.map(([, code, name, desc, note, action, url]) => (
            <a
              key={name}
              href={url}
              className="program-card card p-6 flex flex-col gap-2"
            >
              <span className="eyebrow">{code}</span>
              <h3 className="text-title-lg">{name}</h3>
              <p className="muted text-body-md">{desc}</p>
              <div className="mt-auto pt-3 border-t border-light-outline-variant flex justify-between gap-2 text-label-sm">
                <span>{note}</span>
                <span className="ink">{action} ↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
