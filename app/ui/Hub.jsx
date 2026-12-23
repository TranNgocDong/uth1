"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Rotate3D,
  Search,
  X,
  Grip,
  RotateCcw,
} from "lucide-react";
import { gsap } from "gsap";
import { Brand } from "./Brand";
import { Theme } from "./Navigation";
import { portal } from "../content";

const mainLinks = [
  ["Tuyển sinh", "/tuyen-sinh", "admission"],
  ["Đào tạo", "/dao-tao", "study"],
  ["Sinh viên", "/sinh-vien", "student"],
  ["Khoa học & Công nghệ", "/nghien-cuu", "research"],
  ["Hợp tác quốc tế", "/hop-tac-quoc-te", "global"],
  ["Tin tức & Sự kiện", "/tin-tuc", "news"],
];
const utilities = [
  ["Thông báo", "/thong-bao"],
  ["Dịch vụ trực tuyến", "/dich-vu"],
  ["Danh bạ đơn vị", "/don-vi"],
];
const additional = [
  ["Tra cứu văn bằng", "/tra-cuu-van-bang"],
  ["Giới thiệu trường", "/gioi-thieu"],
  ["Quản trị đại học", "/quan-tri"],
  ["Cơ sở và địa chỉ", "/co-so-vat-chat"],
  ["Phụ huynh", "/phu-huynh"],
];

export default function Hub() {
  const root = useRef(null),
    menu = useRef(null),
    search = useRef(null),
    scene = useRef(null);
  const canvas = useRef(null),
    dial = useRef(null);
  const [ready, setReady] = useState(false);
  const [preview, setPreview] = useState("bridge");
  useEffect(() => {
    let live = true;
    import("../hub/scene")
      .then(({ mountScene }) => {
        if (live)
          scene.current = mountScene(canvas.current, dial.current, setReady);
      })
      .catch(() => {
        if (live) setReady(false);
      });
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root.current);
      gsap.from(q(".gate-heading span"), {
        yPercent: 30,
        opacity: 0,
        duration: 0.72,
        ease: "power4.out",
        stagger: 0.08,
        clearProps: "transform,opacity",
      });
      gsap.from(q(".gate-sections a"), {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.04,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    });
    function shortcuts(e) {
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !document.querySelector("dialog[open]") &&
        !e.target.matches("input,textarea,select,[contenteditable]")
      ) {
        e.preventDefault();
        search.current?.click();
      }
    }
    document.addEventListener("keydown", shortcuts);
    return () => {
      live = false;
      media.revert();
      document.removeEventListener("keydown", shortcuts);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);
  useEffect(() => {
    if (ready) scene.current?.preview(preview);
  }, [ready, preview]);
  const turn = (step) => {
    setPreview("bridge");
    scene.current?.steer((step * Math.PI) / 8);
  };
  const openMenu = () => {
    setPreview("bridge");
    menu.current.showModal();
  };
  const closeMenu = () => menu.current.close();
  return (
    <main
      id="uth-hub"
      aria-label="Cổng thông tin UTH"
      className="gate"
      ref={root}
      data-live={ready}
      data-scene={preview}
    >
      <header className="gate-top">
        <a href="/" data-back-experience="" aria-label="Trang chủ UTH">
          <Brand />
        </a>
        <a className="gate-back" href="/" data-back-experience="">
          <ArrowLeft size={15} />
          Trang chủ
        </a>
      </header>
      <div className="gate-flags">
        <button
          type="button"
          onClick={openMenu}
          aria-haspopup="dialog"
          aria-controls="gate-index"
        >
          Menu <Grip size={18} />
        </button>
        <a href={portal} rel="noopener noreferrer" target="_blank">
          Cổng sinh viên <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="gate-intro">
        <h1 className="gate-heading">
          <span>Cổng</span>{" "}
          <span>
            thông tin
            <i />
          </span>
        </h1>
        <button
          ref={search}
          className="gate-search"
          data-open-search=""
          aria-label="Tìm kiếm thông tin UTH"
          aria-keyshortcuts="/"
        >
          <Search size={19} aria-hidden="true" />
          Tìm kiếm<kbd>/</kbd>
        </button>
        <nav className="gate-quick" aria-label="Truy cập nhanh">
          {utilities.map(([label, href]) => (
            <a key={href} href={href} data-portal-page="">
              {label}
              <ArrowUpRight size={16} />
            </a>
          ))}
        </nav>
      </div>
      <div className="gate-stage">
        <div className="gate-model">
          <img
            className="gate-poster"
            src="/bridge.webp"
            aria-hidden="true"
            alt=""
            fetchPriority="high"
          />
          <canvas
            ref={canvas}
            role="img"
            aria-label={
              ready && preview !== "bridge"
                ? mainLinks.find((link) => link[2] === preview)[0]
                : "Mô hình 3D cầu dây văng"
            }
          />
        </div>
        <div
          className="gate-compass"
          role="group"
          aria-label="Xoay mô hình cầu dây văng"
          ref={dial}
          hidden={!ready}
        >
          <button
            type="button"
            aria-label="Xoay cầu sang trái"
            onClick={() => turn(-1)}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className="gate-ruler"
            aria-label="Đặt lại góc nhìn"
            title="Đặt lại góc nhìn"
            onClick={() => turn(0)}
          >
            <span />
            <RotateCcw size={13} />
          </button>
          <button
            type="button"
            aria-label="Xoay cầu sang phải"
            onClick={() => turn(1)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
        {ready && preview === "bridge" && (
          <span className="gate-hint">
            <Rotate3D size={19} />
            Kéo để xoay
          </span>
        )}
      </div>

      <nav
        aria-label="Chuyên mục"
        className="gate-sections"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setPreview("bridge");
        }}
      >
        {mainLinks.map(([label, href, id]) => (
          <a
            key={id}
            href={href}
            data-portal-page=""
            onPointerLeave={() => setPreview("bridge")}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setPreview(id);
            }}
            onFocus={(e) => {
              if (e.target.matches(":focus-visible")) setPreview(id);
            }}
          >
            {label}
            <ArrowUpRight size={19} />
          </a>
        ))}
      </nav>
      <dialog
        id="gate-index"
        className="gate-menu"
        ref={menu}
        aria-label="Menu cổng thông tin"
        data-lenis-prevent=""
        onClick={(e) => {
          if (e.target === e.currentTarget || e.target.closest("a"))
            closeMenu();
        }}
      >
        <div>
          <header>
            <a href="/" data-back-experience="" aria-label="Trang chủ UTH">
              <Brand />
            </a>
            <button
              className="gate-close"
              onClick={closeMenu}
              aria-label="Đóng menu"
              autoFocus
            >
              Đóng
              <X size={19} />
            </button>
          </header>
          <nav aria-label="Chuyên mục chính">
            {mainLinks.map(([label, href]) => (
              <a key={href} href={href} data-portal-page="">
                {label}
                <ArrowRight />
              </a>
            ))}
          </nav>
          <nav aria-label="Tiện ích và thông tin">
            {[...utilities, ...additional].map(([label, href]) => (
              <a key={href} href={href} data-portal-page="">
                {label}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </nav>
          <footer>
            <a href={portal} rel="noopener noreferrer" target="_blank">
              Cổng sinh viên <ArrowUpRight size={16} />
            </a>
            <a href="https://ut.edu.vn/en/" lang="en">
              English ↗
            </a>
            <Theme />
          </footer>
        </div>
      </dialog>
    </main>
  );
}
