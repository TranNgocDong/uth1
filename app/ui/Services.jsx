"use client";
import Link from "next/link";
import { useServices } from "./useServices";
import { ArrowUpRight } from "lucide-react";
import { app } from "../content";
import { servicePaths } from "../records";
import { Icon } from "./Navigation";
import { guides } from "../guides";
import catalog from "./catalog.json";
const { cards, groups } = catalog;
const destinations = cards.map(([, , , , target]) =>
  typeof target === "number" ? servicePaths[target] : target,
);
export function Services() {
  const [group, set, ref] = useServices();
  const shown = cards.map(([, , , types]) =>
    types.split(" ").includes(groups[group][0]),
  );
  const count = shown.filter(Boolean).length;
  // Balance the final rows in the three-column layout (e.g. 7 → 3 + 2 + 2).
  const wide = count % 3 === 1 ? 4 : count % 3;
  let slot = 0;
  return (
    <section id="hub-services" className="flex flex-col gap-6">
      <div
        id="tien-ich"
        className="flex flex-wrap items-end justify-between gap-4 scroll-mt-40"
      >
        <h1 className="font-headline text-headline-lg">Dịch vụ trực tuyến</h1>
        <div
          role="group"
          aria-label="Lọc dịch vụ theo nhóm người dùng"
          className="service-filters flex flex-wrap gap-1"
        >
          {groups.map(([code, label], i) => (
            <button
              key={code}
              className="chip"
              aria-pressed={i === group}
              onClick={() => set(i)}
            >
              {i === group && (
                <span
                  className="filter-ink"
                  data-flip-id="active-service"
                  aria-hidden="true"
                />
              )}
              {label}
            </button>
          ))}
        </div>
      </div>
      <div
        className="services-frame"
        data-short={count <= 6 ? "" : undefined}
        ref={ref}
      >
        <div className="service-grid">
          {cards.map(([icon, title, desc], i) => {
            const visible = shown[i];
            const remaining = visible ? count - slot++ : 0;
            return (
              <div
                key={icon}
                className="service-slot"
                data-out={visible ? undefined : ""}
                data-wide={visible && remaining <= wide ? "" : undefined}
                data-last={count % 2 && remaining === 1 ? "" : undefined}
                inert={!visible}
              >
                <Link
                  href={destinations[i]}
                  className="service-card card flex flex-col p-5 gap-1"
                >
                  <span className="wash" aria-hidden="true" />
                  <div className="service-icons">
                    <Icon>{icon}</Icon>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className={
                        destinations[i].startsWith("/") ? "local-arrow" : ""
                      }
                    />
                  </div>
                  <h3 className="text-title-md">{title}</h3>
                  <p className="text-label-sm muted">{desc}</p>
                </Link>
              </div>
            );
          })}
        </div>
        <a className="app-card" href={app}>
          <img
            className="w-32 h-32 rounded-xl bg-white p-2"
            src="/app.svg"
            alt="QR tải ứng dụng UTH"
            loading="lazy"
          />
          <h3>Ứng dụng UTH</h3>
          <p>Quét mã hoặc chạm để tải về cho iOS và Android.</p>
        </a>
      </div>
      <nav className="help-links text-label-lg" aria-label="Hỗ trợ sinh viên">
        {guides.slice(0, 4).map(({ label, id }) => (
          <a key={id} href={"#" + id}>
            {label}
          </a>
        ))}
        <a href="#huong-dan">
          Tất cả hướng dẫn <span aria-hidden="true">→</span>
        </a>
      </nav>
    </section>
  );
}
