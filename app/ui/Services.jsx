"use client";
import Link from "next/link";
import { useSwap } from "../motion";
import { services, app } from "../content";
import { Icon } from "./Navigation";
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
  const [group, set, ref] = useSwap("services");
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
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <div ref={ref} className="motion-box col-span-12 lg:col-span-9">
          <div key={group} className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {cards.map(
              ([icon, title, desc, types], i) =>
                (!group || types.split(" ").includes(groups[group][0])) && (
                  <Link
                    key={icon}
                    href={destinations[i]}
                    className="service-card card flex flex-col p-5 gap-1"
                  >
                    <Icon>{icon}</Icon>
                    <h3 className="text-title-md">{title}</h3>
                    <p className="text-label-sm muted">{desc}</p>
                  </Link>
                ),
            )}
          </div>
        </div>
        <a
          className="col-span-12 lg:col-span-3 p-6 rounded-xl bg-light-primary-container text-light-on-primary flex flex-col items-center justify-center text-center gap-4"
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
            Quét mã QR để cài đặt ứng dụng sinh viên UTH trên iOS và Android.
          </p>
        </a>
      </div>
    </section>
  );
}
