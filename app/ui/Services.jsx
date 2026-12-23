"use client";
import Link from "next/link";
import { useServices } from "./useServices";
import { ArrowUpRight } from "lucide-react";
import { services, app } from "../content";
import { Icon } from "./Navigation";
import { guides } from "../guides";
import catalog from "./catalog.json";
const { cards, groups } = catalog;
const destinations = [
  services[0][1],
  "/tuyen-sinh",
  services[2][1],
  services[3][1],
  "/dich-vu",
  services[5][1],
  services[7][1],
  services[8][1],
  services[12][1],
];
export function Services() {
  const [group, set, ref] = useServices();
  const shown = cards.map(
    ([, , , types]) => !group || types.split(" ").includes(groups[group][0]),
  );
  const count = shown.filter(Boolean).length;
  let slot = 0;
  return (
    <section id="hub-services" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">
            PHÂN NHÓM NGƯỜI DÙNG &amp; DỊCH VỤ TRỰC TUYẾN
          </span>
          <h2 className="font-headline text-headline-lg">
            <Link href="/dich-vu">Truy cập nhanh dịch vụ UTH</Link>
          </h2>
        </div>
        <div className="service-filters flex flex-wrap gap-1">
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
        data-compact={count <= 2 ? "" : undefined}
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
                data-wide={count % 3 === 2 && remaining <= 2 ? "" : undefined}
                data-last={count % 2 && remaining === 1 ? "" : undefined}
                data-single={count === 1 ? "" : undefined}
                inert={!visible}
              >
                <Link
                  href={destinations[i]}
                  className="service-card card flex flex-col p-5 gap-1"
                >
                  <span className="wash" aria-hidden="true" />
                  <div className="service-icons">
                    <Icon>{icon}</Icon>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </div>
                  <h3 className="text-title-md">{title}</h3>
                  <p className="text-label-sm muted">{desc}</p>
                </Link>
              </div>
            );
          })}
        </div>
        <a
          className="app-card p-6 rounded-xl bg-light-primary-container text-light-on-primary flex flex-col items-center justify-center text-center gap-4"
          href={app}
        >
          <img
            className="w-32 h-32 rounded-xl bg-white p-2"
            src="/app.svg"
            alt="QR tải ứng dụng UTH"
            loading="lazy"
          />
          <h3 className="text-title-lg text-accent">APP UTH</h3>
          <p className="text-body-md text-light-on-primary/85">
            Quét mã QR để tải ứng dụng cho iOS và Android.
          </p>
        </a>
      </div>
      <nav className="help-links text-label-lg" aria-label="Hỗ trợ sinh viên">
        {guides.slice(0, 4).map(({ label, id }) => (
          <Link key={id} href={"/dich-vu#" + id}>
            {label}
          </Link>
        ))}
        <Link href="/dich-vu#huong-dan">
          Tất cả hướng dẫn <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </section>
  );
}
