"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CirclePlay,
  Search as SearchIcon,
} from "lucide-react";
import { normalize, searchIndex, menuItems } from "../records";
import { portal } from "../content";
export function Icon({ children }) {
  return (
    <span aria-hidden="true" className="material-symbols-outlined">
      {children}
    </span>
  );
}
export function Theme() {
  const [night, set] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    const sync = () => set(el.classList.contains("dark"));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return (
    <button
      aria-label="Đổi màu giao diện"
      aria-pressed={night}
      className="circle"
      onClick={() => {
        const on = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem("uth-theme", on ? "teal" : "cobalt");
        } catch {}
      }}
    >
      <Icon>{night ? "light_mode" : "dark_mode"}</Icon>
    </button>
  );
}
export function Navigation({ mobile = false }) {
  const [open, set] = useState(-1);
  return (
    <nav
      aria-label={mobile ? "Menu UTH (8 nhóm)" : "8 nhóm menu chính UTH Hub"}
      className={mobile ? "drawer-nav" : "hub-nav max-w-7xl mx-auto px-6"}
      onMouseLeave={() => !mobile && set(-1)}
      onKeyDown={(e) => {
        if (e.key === "Escape") set(-1);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(-1);
      }}
    >
      <ul
        className={
          mobile
            ? "flex flex-col gap-2 text-title-md"
            : "flex justify-between gap-1 py-2 text-label-lg"
        }
      >
        {menuItems.map(({ label, href, items }, i) => {
          const title = mobile
            ? i + 1 + ". " + label + (i === 6 ? " (31)" : "")
            : label;
          return (
            <li
              key={label}
              className="relative"
              onPointerEnter={(e) => {
                if (!mobile && e.pointerType === "mouse") set(i);
              }}
            >
              {href ? (
                <a href={href}>{title}</a>
              ) : (
                <>
                  <button
                    aria-expanded={open === i}
                    onClick={(e) =>
                      set(
                        open === i &&
                          (mobile ||
                            !e.detail ||
                            e.nativeEvent.pointerType === "touch")
                          ? -1
                          : i,
                      )
                    }
                  >
                    {title}
                    {(mobile || !i) && <Icon>expand_more</Icon>}
                  </button>
                  {open === i && (
                    <div
                      className={"submenu " + (i >= 5 ? "right-0" : "left-0")}
                    >
                      <ul data-lenis-prevent>
                        {items.map(([n, u], j) => (
                          <li
                            key={n + u + j}
                            style={{ "--delay": Math.min(j, 6) * 0.026 + "s" }}
                          >
                            <Link href={u} onClick={() => set(-1)}>
                              {n}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
function Search() {
  const [q, set] = useState("");
  const matches = normalize(q)
    ? searchIndex.filter(([n]) => normalize(n).includes(normalize(q)))
    : [
        ["Cổng sinh viên", portal],
        ["Tuyển sinh 2026", "/tuyen-sinh"],
        ["Danh bạ 31 đơn vị", "/don-vi"],
        ["Thông báo mới", "/tin-tuc#thong-bao"],
      ];
  return (
    <>
      <input
        autoFocus
        type="search"
        className="field"
        placeholder="Tìm dịch vụ, đơn vị, tin tức, thông báo..."
        aria-label="Tìm kiếm thông tin"
        value={q}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && matches.length)
            e.currentTarget.nextElementSibling.querySelector("a")?.click();
        }}
      />
      <div className={q ? "results" : "choices"}>
        {matches.length
          ? matches.map(([n, u]) => (
              <Link key={n + u} href={u}>
                {n}
              </Link>
            ))
          : "Không tìm thấy kết quả phù hợp."}
      </div>
    </>
  );
}
const topics = [
  ["01", "Thương hiệu"],
  ["02", "Con người UTH"],
  ["03", "Lịch sử hình thành"],
  ["04", "Đào tạo"],
  ["05", "Khoa học và công nghệ"],
  ["06", "Hợp tác quốc tế"],
  ["07", "Đời sống sinh viên"],
  ["08", "Cơ sở vật chất"],
  ["09", "Khám phá UTH Hub"],
];
const mobileTopics = [
  ...topics.slice(0, 3),
  ["04", "Đào tạo và công nghệ", "04–05"],
  ["06", "Quốc tế và sinh viên", "06–08"],
  topics[8],
];
function StoryMenu({ mobile, active }) {
  return (
    <>
      <div className="story-tools">
        <button type="button" data-open-search="">
          <SearchIcon size={17} />
          Tìm kiếm
        </button>
        <button type="button" data-film="">
          <CirclePlay size={17} />
          Xem phim
        </button>
        <a href="https://ut.edu.vn/en/" aria-label="English version">
          VI / EN
        </a>
      </div>
      <nav aria-label="Chủ đề giới thiệu" className="story-links">
        {(mobile ? mobileTopics : topics).map(([id, label, number]) => {
          const target = "topic-" + id;
          return (
            <a
              key={id}
              href={"#" + target}
              aria-current={active === target ? "step" : undefined}
            >
              <span className="font-mono">{number || id}</span>
              {label}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          );
        })}
      </nav>
      <div className="story-shortcuts">
        <a href="/hub" data-launch-hub="" className="experience-start">
          Vào UTH Hub <ArrowRight size={17} />
        </a>
        <a href={portal} target="_blank" rel="noopener noreferrer">
          Cổng sinh viên <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}
export function Overlays() {
  const [story, setStory] = useState({});
  const [panel, set] = useState(null),
    box = useRef(null);
  useEffect(() => {
    const handle = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.matches("[data-open-search]")) set("search");
      if (b.matches("[data-drawer]")) set("menu");
      if (b.matches("[data-story-menu]")) {
        const root = b.closest("#m-experience,#uth-experience");
        setStory({
          mobile: root.id === "m-experience",
          active: root.dataset.current?.replace(/^m-/, ""),
        });
        set("story");
      }
      if (b.matches("#watch-film-btn,[data-film]")) set("film");
      if (b.matches("#open-consult-btn")) set("consult");
    };
    document.addEventListener("click", handle);
    return () => document.removeEventListener("click", handle);
  }, []);
  useEffect(() => {
    const dialog = box.current;
    if (!panel) return;
    dialog.showModal();
    dialog.querySelector("input")?.focus();
    const pause = () => {
      if (document.hidden) dialog.querySelector("video")?.pause();
    };
    document.addEventListener("visibilitychange", pause);
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("visibilitychange", pause);
      document.body.style.overflow = before;
      dialog.close();
    };
  }, [panel]);
  const titles = {
    menu: "Menu UTH (8 nhóm)",
    story: "Khám phá UTH",
    search: "Tìm kiếm toàn website UTH",
    film: "Phim giới thiệu UTH · Hải trình 38 năm",
    consult: "Đăng ký tư vấn xét tuyển",
  };
  return (
    <dialog
      id="uth-overlay"
      data-lenis-prevent
      ref={box}
      className={"overlay " + panel}
      aria-label={titles[panel]}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          set(null);
        }
      }}
      onCancel={() => set(null)}
      onClick={(e) => {
        if (e.target === box.current || e.target.closest("a")) set(null);
      }}
    >
      {panel && (
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center gap-3">
            <h3 className="text-title-lg">{titles[panel]}</h3>
            <button
              className="circle"
              aria-label="Đóng"
              onClick={() => set(null)}
            >
              <Icon>close</Icon>
            </button>
          </div>
          {panel === "story" && <StoryMenu {...story} />}
          {panel === "menu" && (
            <>
              <div className="flex items-center gap-4">
                <button data-open-search aria-label="Tìm kiếm">
                  <Icon>search</Icon>
                </button>
                <a href="https://ut.edu.vn/en/">VI / EN</a>
                <Theme />
                <button data-film aria-label="Xem phim giới thiệu">
                  <Icon>play_circle</Icon>
                </button>
              </div>
              <Navigation mobile />
            </>
          )}
          {panel === "search" && <Search />}
          {panel === "film" && (
            <>
              <video
                onError={(e) => {
                  e.currentTarget.hidden = true;
                  e.currentTarget.nextElementSibling.hidden = false;
                }}
                controls
                playsInline
                autoPlay
                muted
                poster="/uth/6.webp"
                src="/uth/hai-trinh.mp4"
              />
              <img hidden src="/uth/6.webp" alt="Khuôn viên UTH" />
              <p>
                Trường Đại học Giao thông vận tải TP.HCM — Kiến thức · Kỹ năng ·
                Sáng tạo · Hội nhập
              </p>
            </>
          )}
          {panel === "consult" && (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                const form = new FormData(e.currentTarget);
                location.href =
                  "mailto:uth-hcmc@ut.edu.vn?subject=" +
                  encodeURIComponent(titles.consult) +
                  "&body=" +
                  encodeURIComponent(form.get("name") + "\n" + form.get("tel"));
              }}
            >
              <input
                required
                className="field"
                name="name"
                placeholder="Họ và tên thí sinh / phụ huynh"
              />
              <input
                required
                type="tel"
                name="tel"
                className="field"
                placeholder="Số điện thoại liên hệ"
              />
              <button className="primary">Gửi thông tin tư vấn</button>
            </form>
          )}
        </div>
      )}
    </dialog>
  );
}
