"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Headset,
  Landmark,
  LogIn,
  Mail,
  Smartphone,
} from "lucide-react";
import { addresses, app, groups, links, orgs, services } from "../content";
import { news, notices } from "../records";
import { useSwap } from "../motion";

const audiences = ["Tất cả", "Sinh viên", "Thí sinh", "Giảng viên", "Đối tác"];
const shortcuts = [
  [0, GraduationCap, [1]],
  [1, LogIn, [2]],
  [3, BriefcaseBusiness, [1, 4]],
  [4, Award, [1, 4]],
  [5, Landmark, [3], "Hội đồng giáo sư cơ sở"],
  [6, Smartphone, [1, 3]],
  [7, BookOpen, [1, 3]],
  [8, Headset, [1, 2, 3]],
  [12, Mail, [3], "Tin nội bộ"],
];

function Filters({ labels, selected, onSelect, name }) {
  return (
    <div className="tp-filters" role="group" aria-label={name}>
      {labels.map((label, index) => (
        <button
          type="button"
          key={label}
          aria-pressed={index === selected}
          onClick={() => onSelect(index)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function Services() {
  const [audience, select, ref] = useSwap("services");
  return (
    <section className="tp-section tour-wrap" id="hub-services">
      <h2>
        <Link href="/dich-vu">Dịch vụ trực tuyến</Link>
      </h2>
      <Filters
        name="Đối tượng sử dụng"
        labels={audiences}
        selected={audience}
        onSelect={select}
      />
      <div className="motion-box" ref={ref}>
        <div className="tp-services" key={audience}>
          {shortcuts
            .filter(([, , roles]) => !audience || roles.includes(audience))
            .map(([id, Icon, , title]) => (
              <Link
                key={id}
                href={id === 1 ? "/tuyen-sinh" : services[id][1]}
                className={id === 0 ? "tp-student" : undefined}
              >
                <Icon size={32} strokeWidth={1.5} aria-hidden="true" />
                {title || services[id][0]}
                <ArrowUpRight
                  className="tp-arrow"
                  size={20}
                  aria-hidden="true"
                />
              </Link>
            ))}
        </div>
      </div>
      <a className="tp-app" href={app}>
        <img
          src="/app.svg"
          width={54}
          height={54}
          alt="Mã QR tải ứng dụng UTH"
          loading="lazy"
        />
        Mở ứng dụng UTH →
      </a>
    </section>
  );
}

// Both feeds keep their first item featured while the list advances.
function Article({ item, featured, notice }) {
  const [title, href, photo, metadata] = item;
  const date = notice ? photo && photo + "/2026" : metadata?.split(" · ")[0];
  return (
    <a className={featured ? "tp-featured" : "tp-story"} href={href}>
      {!notice && photo && <img loading="lazy" src={photo} alt="" />}
      <div>
        {date && <span>{date}</span>}
        <h3>{title}</h3>
      </div>
      {!featured && (
        <ArrowUpRight className="tp-arrow" size={26} aria-hidden="true" />
      )}
    </a>
  );
}

function FeedPage({ tab }) {
  const [page, turn, ref] = useSwap("feed");
  const articles = tab ? notices : news;
  const count = Math.ceil((articles.length - 1) / 3);

  return (
    <div className="tp-columns">
      <Article item={articles[0]} notice={tab === 1} featured />
      <div className="tp-side">
        <div className="motion-box" ref={ref} aria-live="polite">
          <div className="tp-stories" key={tab + "-" + page}>
            {articles.slice(1 + page * 3, 4 + page * 3).map((item) => (
              <Article item={item} notice={tab === 1} key={item[1]} />
            ))}
          </div>
        </div>
        <div className="tp-pages">
          <button disabled={!page} onClick={() => turn(page - 1)}>
            ← Trước
          </button>
          <select
            aria-label="Chọn trang bảng tin"
            value={page}
            onChange={(e) => turn(Number(e.target.value))}
          >
            {Array.from({ length: count }, (_, index) => (
              <option key={index} value={index}>
                {index + 1} / {count}
              </option>
            ))}
          </select>
          <button disabled={page >= count - 1} onClick={() => turn(page + 1)}>
            Sau →
          </button>
        </div>
      </div>
    </div>
  );
}

function Bulletin() {
  const [tab, select] = useState(0);
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#thong-bao") select(1);
      if (window.location.hash === "#hub-news") select(0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <section className="tp-section tp-news" id="hub-news">
      <div className="tour-wrap">
        <div className="tp-heading" id="thong-bao">
          <h2>
            <Link href={tab ? "/tin-tuc#thong-bao" : "/tin-tuc"}>
              Nhịp sống UTH
            </Link>
          </h2>
          <Filters
            name="Bảng tin"
            labels={["Tin tức – Sự kiện", "Thông báo mới"]}
            selected={tab}
            onSelect={select}
          />
        </div>
        <FeedPage key={tab} tab={tab} />
      </div>
    </section>
  );
}

const partners = [0, 2, 3, 4, 1, 5, 6].map((i) => orgs[i]);
const reducedMotion = "(prefers-reduced-motion: reduce)";
function PartnerStrip() {
  const [viewport, slider] = useEmblaCarousel({ loop: true, align: "start" }, [
    AutoScroll({
      speed: 0.45,
      playOnInit: false,
      startDelay: 0,
      stopOnInteraction: false,
      breakpoints: { [reducedMotion]: { active: false } },
    }),
  ]);
  useEffect(() => {
    if (!slider) return;
    let visible = false;
    function sync() {
      const animation = slider.plugins().autoScroll;
      if (
        visible &&
        !document.hidden &&
        !window.matchMedia(reducedMotion).matches
      )
        animation.play();
      else animation.stop();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(slider.rootNode());
    slider.on("reInit", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      slider.off("reInit", sync);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [slider]);

  function move(next) {
    if (!slider) return;
    const jump = window.matchMedia(reducedMotion).matches;
    if (!jump) slider.plugins().autoScroll.reset();
    if (next) slider.scrollNext(jump);
    else slider.scrollPrev(jump);
  }

  return (
    <>
      <div className="tp-heading">
        <h2>Mạng lưới liên kết</h2>
        <div className="tp-arrows">
          <button aria-label="Đơn vị trước" onClick={() => move(false)}>
            ←
          </button>
          <button aria-label="Đơn vị tiếp theo" onClick={() => move(true)}>
            →
          </button>
        </div>
      </div>
      <div className="tp-strip" ref={viewport}>
        <div>
          {partners.map(([name, title, url, id]) => (
            <a key={id} href={url} title={title}>
              <img src={`/logos/${id}.png`} alt="" loading="lazy" />
              {id === "tapchi"
                ? "Tạp chí KHCN và GTVT"
                : id === "lic"
                  ? "Thư viện"
                  : name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

function Network() {
  const [tab, select, ref] = useSwap("links");
  const [, start, end] = groups[tab];
  return (
    <section className="tp-section tour-wrap" id="hub-units">
      <PartnerStrip />
      <Link className="tp-units" href="/don-vi">
        Danh bạ 31 đơn vị trực thuộc{" "}
        <ArrowUpRight size={22} aria-hidden="true" />
      </Link>
      <div className="tp-network">
        <div>
          <h3>Liên kết khác</h3>
          <Filters
            name="Loại liên kết"
            labels={[
              "Cơ quan và thông tin",
              "Các trường ĐH",
              "Tổ chức hàng hải",
              "Báo điện tử",
            ]}
            selected={tab}
            onSelect={select}
          />
        </div>
        <div className="motion-box" ref={ref}>
          <div key={tab} className="tp-links">
            {links.slice(start, end).map(([label, url]) => (
              <a key={url} href={url}>
                {label === "LuatVietnam" ? "Luật Việt Nam" : label}
                <ArrowUpRight
                  className="tp-arrow"
                  size={26}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="hub-footer" className="tp-footer">
      <div className="tour-wrap">
        <a href="https://ut.edu.vn/" className="tp-brand">
          <img src="/uth-logo.png" alt="UTH" />
        </a>
        <div className="tp-contact">
          <div>
            <h2>Liên hệ</h2>
            <p>
              Tuyển sinh <a href="tel:02835128986">028 3512 8986</a>
            </p>
            <p>
              Đào tạo <a href="tel:02838992862">028 3899 2862</a>
            </p>
            <p>
              Văn thư <a href="tel:02838991373">028 3899 1373</a>
            </p>
            <a href="mailto:uth-hcmc@ut.edu.vn">uth-hcmc@ut.edu.vn</a>
          </div>
          <ol>
            {addresses.map((location, i) => (
              <li key={location}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {i < 5
                  ? "Giảng đường " + location.replace("Phường ", "P. ")
                  : location}
              </li>
            ))}
          </ol>
        </div>
        <div className="tp-credits">
          <span>© UTH　·　Bản thử nghiệm</span>
          <a href="https://www.facebook.com/TruongDHGiaothongvantaiTPHCM">
            Facebook
          </a>
          <a href="https://www.youtube.com/TruongDHGiaothongvantaiTPHCM">
            YouTube
          </a>
          <a href="https://ut.edu.vn/rss.php">RSS</a>
          <a href="#top">Về đầu trang ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default function TourPortal() {
  return (
    <div className="tour-portal">
      <Services />
      <Bulletin />
      <Network />
      <Contact />
    </div>
  );
}
