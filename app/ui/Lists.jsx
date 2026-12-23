"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { matches, directoryLabels, units, unitPath } from "../records";
import { useSwap } from "../motion";
import Link from "next/link";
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
          <span className="eyebrow">Cơ cấu tổ chức</span>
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
          {list.map(({ id, title, category, description, phone, email }) => (
            <article
              key={id}
              id={id}
              className="card unit-card p-5 flex flex-col gap-3"
            >
              <span className="eyebrow uppercase">
                {directoryLabels[category]}
              </span>
              <h2 className="text-title-lg">
                <Link
                  prefetch={false}
                  className="ink flex items-start justify-between gap-2"
                  href={unitPath(id)}
                >
                  {title}{" "}
                  <ArrowRight
                    size={17}
                    className="shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
                </Link>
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
                <Link
                  className="w-full text-label-lg"
                  prefetch={false}
                  href={unitPath(id)}
                >
                  Xem thông tin đơn vị →
                </Link>
              </div>
            </article>
          ))}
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
