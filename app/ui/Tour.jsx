"use client";
import { useEffect, useLayoutEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  ArrowUpRight,
  Play,
  Pause,
} from "lucide-react";
import { gsap } from "gsap";
import { links } from "../content";
import TourHeader from "./TourHeader";

const scenes = [
  {
    label: "Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh",
    title: "Cùng UTH",
    accent: "đi xa hơn.",
    film: "welcome",
    position: "74%",
    seconds: 4,
  },
  {
    label: "Giới thiệu",
    title: "Con người UTH",
    desc: "Gặp gỡ cộng đồng sinh viên Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh.",
    link: links[0],
    film: "people",
    position: "71%",
    seconds: 3.2,
  },
  {
    label: "Lịch sử",
    title: "Khởi đầu từ 1988",
    desc: "253 sinh viên trong khóa đầu tiên. Đến năm 2001, Trường Đại học Giao thông vận tải TP.HCM chính thức được thành lập.",
    link: links[1],
    image: "/uth/1.webp",
    split: true,
    seconds: 4.4,
  },
  {
    label: "Đào tạo",
    title: "Trước khi ra khơi",
    desc: "Trong phòng mô phỏng, sinh viên luyện điều khiển tàu và xử lý tình huống ngay trên bờ.",
    link: ["Tuyển sinh", "/tuyen-sinh"],
    image: "/uth/3.webp",
    position: "35%",
    seconds: 3.6,
  },
  {
    label: "Khoa học và Công nghệ",
    title: "Từ ý tưởng đến thử nghiệm",
    desc: "Khám phá hoạt động nghiên cứu của giảng viên và sinh viên UTH.",
    link: ["Xem nghiên cứu", links[19][1]],
    image: "/tour/lab.avif",
    arch: true,
    split: true,
    seconds: 3.6,
  },
  {
    label: "Hợp tác quốc tế",
    title: "Kết nối thế giới",
    desc: "Tìm hiểu các chương trình và hoạt động hợp tác quốc tế của trường.",
    link: links[20],
    film: "world",
    right: true,
    position: "25%",
    seconds: 3.2,
  },
  {
    label: "Đời sống sinh viên",
    title: "Sau giờ lên lớp",
    desc: "Thể thao, hoạt động cộng đồng và những sự kiện mới của sinh viên UTH.",
    link: ["Bảng tin", "/hub#hub-news"],
    film: "life",
    position: "64%",
    seconds: 3.6,
  },
  {
    label: "Khuôn viên",
    title: "Một vòng giảng đường",
    desc: "Xem địa chỉ từng cơ sở học tập và thực hành của trường.",
    link: ["Các cơ sở", "/hub#hub-footer"],
    image: "/tour/campus.webp",
    split: true,
    seconds: 4,
  },
  {
    label: "UTH Hub",
    title: "Sẵn sàng",
    accent: "khám phá?",
    image: "/tour/ready.webp",
    position: "70%",
  },
];
const last = scenes.length - 1;
const number = (n) => String(n).padStart(2, "0");
const reduce = "(prefers-reduced-motion: reduce)";
const redirects = {
  "#uth-hub": "",
  "#services": "#hub-services",
  "#tin-tuc": "#hub-news",
  "#thong-bao": "#thong-bao",
};

function Background({ scene, active, index, paused }) {
  const video = useRef(null);
  const poster = scene.image || "/tour/" + scene.film + ".webp";
  useEffect(() => {
    const el = video.current;
    if (!el || !active) return;
    const pref = matchMedia(reduce);
    const sync = () => {
      if (
        document.hidden ||
        paused ||
        pref.matches ||
        document.querySelector("dialog[open]")
      )
        el.pause();
      else {
        if (!el.hasAttribute("src")) el.src = "/tour/" + scene.film + ".mp4";
        el.play().catch(() => {});
      }
    };
    const watcher = new MutationObserver(sync);
    const dialog = document.querySelector("dialog");
    if (dialog)
      watcher.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    sync();
    pref.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      el.pause();
      watcher.disconnect();
      pref.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [active, scene, paused]);
  return (
    <div
      className={"tour-media" + (scene.arch ? " tour-arch" : "")}
      style={{ "--subject": scene.position || "50%" }}
      aria-hidden="true"
    >
      <img
        src={poster}
        alt=""
        fetchPriority={index === 0 ? "high" : active ? "auto" : "low"}
      />
      {scene.film && (
        <video
          muted
          playsInline
          loop
          ref={video}
          preload="none"
          onPlaying={(e) => (e.currentTarget.dataset.playing = "")}
          onError={(e) => delete e.currentTarget.dataset.playing}
        />
      )}
    </div>
  );
}

function Start() {
  return (
    <Link href="/hub" className="tour-start" data-tour-switch>
      Bắt đầu{" "}
      <span>
        <ArrowRight size={20} />
      </span>
    </Link>
  );
}

export default function Tour() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const router = useRouter(),
    root = useRef(null),
    previous = useRef(0);
  const end = index === last;
  function choose(next) {
    setPlaying(false);
    setPaused(false);
    setIndex(Math.min(last, Math.max(0, next)));
  }
  useEffect(() => {
    const sync = () => {
      const hash = location.hash;
      if (hash in redirects || hash.startsWith("#hub-")) {
        router.replace("/hub" + (redirects[hash] ?? hash));
        return;
      }
      const match = hash.match(/^#(?:m-)?topic-0?([1-9])$/);
      choose(match ? Number(match[1]) - 1 : 0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [router]);

  useEffect(() => {
    if (!playing || end) return;
    let timer;
    const sync = () => {
      clearTimeout(timer);
      if (!document.hidden && !document.querySelector("dialog[open]")) {
        timer = setTimeout(() => {
          setIndex(index + 1);
          if (index + 1 === last) setPlaying(false);
        }, scenes[index].seconds * 1000);
      }
    };
    const watch = new MutationObserver(sync);
    watch.observe(document.querySelector("dialog"), {
      attributes: true,
      attributeFilter: ["open"],
    });
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      clearTimeout(timer);
      watch.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [index, playing, end]);

  useLayoutEffect(() => {
    const all = root.current.querySelectorAll(".tour-scene");
    const old = all[previous.current],
      next = all[index];
    const direction = previous.current < index ? 1 : -1;
    if (previous.current !== index) {
      const hash = index ? "#topic-" + number(index + 1) : "";
      if (location.hash !== hash)
        history.replaceState(
          null,
          "",
          location.pathname + location.search + hash,
        );
    }
    previous.current = index;
    if (old === next || matchMedia(reduce).matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
      tl.set(old, { visibility: "visible", opacity: 1, zIndex: 1 })
        .set(next, { visibility: "visible", opacity: 0, zIndex: 2 })
        .to(
          old.querySelector(".tour-copy"),
          { y: -24 * direction, opacity: 0, duration: 0.31 },
          0,
        )
        .to(next, { opacity: 1, duration: 0.53 }, 0.06)
        .set(old, { visibility: "hidden" }, 0.59)
        .from(
          next.querySelector(".tour-media"),
          { scale: 1.025, duration: 0.84, ease: "power2.out" },
          0.08,
        )
        .from(
          next.querySelector(".tour-copy"),
          { y: 28 * direction, opacity: 0, duration: 0.45, ease: "power3.out" },
          0.28,
        );
    }, root);
    return () => ctx.revert();
  }, [index]);

  useEffect(() => {
    const el = root.current;
    let lastMove = -1000,
      lastEvent = -1000,
      delta = 0,
      origin;
    const blocked = () =>
      document.querySelector("dialog[open]") ||
      !document.querySelector("#tour-curtain[hidden]");
    const step = (dir) => {
      setPlaying(false);
      setPaused(false);
      setIndex((n) => Math.max(0, Math.min(last, n + dir)));
    };
    function wheel(e) {
      if (blocked() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY))
        return;
      e.preventDefault();
      const now = performance.now(),
        rest = now - lastEvent;
      lastEvent = now;
      if (rest > 150 || Math.sign(delta) !== Math.sign(e.deltaY)) delta = 0;
      if (
        now - lastMove < 630 ||
        (rest < 90 && now - lastMove < 1050 && Math.abs(e.deltaY) < 35)
      )
        return;
      delta += e.deltaY * (e.deltaMode ? 32 : 1);
      if (Math.abs(delta) >= 32) {
        lastMove = now;
        step(Math.sign(delta));
        delta = 0;
      }
    }
    function key(e) {
      if (blocked() || e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
      if (e.key === " " && e.target.closest("button,a")) return;
      if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key)) step(1);
      else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) step(-1);
      else if (e.key === "Home") choose(0);
      else if (e.key === "End") choose(last);
      else return;
      e.preventDefault();
    }
    function start(e) {
      origin = e.touches.length === 1 ? e.touches[0] : null;
    }
    // Prevent inertial scrolling from consuming the tap after a fast swipe.
    // Keep small taps and multi-touch zoom native.
    function drag(e) {
      if (e.touches.length !== 1) {
        origin = null;
        return;
      }
      if (!origin || !e.cancelable || window.visualViewport?.scale > 1) return;
      const finger = e.touches[0];
      if (
        Math.hypot(
          finger.clientX - origin.clientX,
          finger.clientY - origin.clientY,
        ) > 10
      )
        e.preventDefault();
    }
    function swipe(e) {
      if (!origin || blocked() || window.visualViewport?.scale > 1) return;
      const p = e.changedTouches[0],
        x = origin.clientX - p.clientX,
        y = origin.clientY - p.clientY;
      origin = null;
      const distance = Math.abs(y) > Math.abs(x) ? y : x;
      if (Math.abs(distance) > 42) step(Math.sign(distance));
    }
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", drag, { passive: false });
    el.addEventListener("touchend", swipe);
    window.addEventListener("keydown", key);
    return () => {
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchmove", drag);
      el.removeEventListener("touchend", swipe);
      window.removeEventListener("keydown", key);
    };
  }, []);
  return (
    <div className="uth-tour" ref={root}>
      <TourHeader />
      <main
        className="tour-stage"
        aria-label="Giới thiệu trường"
        aria-live={playing ? "off" : "polite"}
      >
        {scenes.map((scene, i) => (
          <section
            key={scene.title}
            className={
              "tour-scene" +
              (scene.split ? " tour-split" : "") +
              (scene.right ? " tour-right" : "") +
              (scene.accent ? " tour-cover" : "") +
              (i === 3 ? " tour-bridge" : "")
            }
            data-active={i === index ? "" : undefined}
            inert={i !== index}
            aria-hidden={i !== index}
          >
            <Background
              scene={scene}
              active={index === i}
              index={i}
              paused={paused}
            />
            <div className="tour-copy">
              <div className="tour-kicker">{scene.label}</div>
              <h1>
                {scene.title} {scene.accent && <em>{scene.accent}</em>}
              </h1>
              {scene.desc && <p>{scene.desc}</p>}
              {scene.link ? (
                <Link className="tour-more" href={scene.link[1]}>
                  {scene.link[0]}
                  <ArrowUpRight size={14} />
                </Link>
              ) : (
                <div className="tour-cta">
                  <Start />
                  {i === 0 && (
                    <button type="button" data-film>
                      Phim giới thiệu
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>
        ))}
      </main>
      <div className="tour-controls tour-wrap">
        <button
          className="tour-scroll"
          onClick={() => choose(end ? 0 : index + 1)}
        >
          {end ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
          {end ? "Về đầu trang" : "Cuộn khám phá"}
        </button>
        <div className="tour-track">
          {scenes.map((scene, i) => (
            <button
              className="tour-step"
              onClick={() => choose(i)}
              key={scene.label}
              aria-label={number(i + 1) + " · " + scene.label}
              aria-current={i === index ? "step" : undefined}
            />
          ))}
        </div>
        <div className="tour-buttons">
          {!end && (
            <button
              className="tour-play"
              title={playing ? "Tạm dừng" : "Tự chuyển cảnh"}
              aria-label={playing ? "Tạm dừng" : "Tự chuyển cảnh"}
              onClick={() => {
                setPlaying(!playing);
                setPaused(playing);
              }}
            >
              {playing ? <Pause /> : <Play />}
            </button>
          )}
          <span>{number(index + 1)} / 09</span>
          <button
            aria-label="Cảnh trước"
            className="tour-arrow"
            onClick={() => choose(index === 0 ? last : index - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Cảnh sau"
            className="tour-arrow"
            onClick={() => choose(end ? 0 : index + 1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
