"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { courses, levels, decision, bulletin } from "../courses";
import { matches } from "../records";
import { useSwap } from "../motion";
export function Programs() {
  return (
    <Suspense fallback={<Catalog initial={0} />}>
      <SelectedLevel />
    </Suspense>
  );
}
function SelectedLevel() {
  const level = useSearchParams().get("he");
  return <Catalog key={level} initial={Math.max(0, levels.indexOf(level))} />;
}
function Catalog({ initial }) {
  const [tab, set, ref] = useSwap("programs", initial);
  const [term, query] = useState("");
  const [track, choose] = useState("");
  const [campus, locate] = useState("");
  const [score, compare] = useState("");
  const [limit, show] = useState(10);
  const list = courses.filter(
    (item) =>
      item.level === levels[tab] &&
      matches(
        term,
        item.name,
        item.code,
        item.track,
        item.description,
        item.location,
      ) &&
      (tab !== 0 ||
        ((!track || item.track === track) &&
          (!campus || item.location === campus) &&
          (score === "" || item.score <= Number(score)))),
  );
  const clear = () => {
    query("");
    choose("");
    locate("");
    compare("");
    show(10);
  };
  return (
    <section id="chuong-trinh" className="catalog">
      <div className="catalog-title">
        <h2 className="font-headline text-headline-lg">Tra cứu ngành học</h2>
        <div className="flex gap-2 flex-wrap">
          {["Đại học chính quy", "Sau đại học", "Liên kết quốc tế"].map(
            (label, i) => (
              <button
                key={label}
                className="chip"
                aria-pressed={i === tab}
                onClick={() => {
                  if (i !== tab) {
                    clear();
                    set(i);
                    window.history.replaceState(
                      null,
                      "",
                      "/tuyen-sinh?he=" + levels[i] + "#chuong-trinh",
                    );
                  }
                }}
              >
                {label}
              </button>
            ),
          )}
        </div>
      </div>
      <p className="muted">
        {tab === 0
          ? "Điểm chuẩn xét tuyển kết hợp đợt đầu năm 2026. Mỗi mã tương ứng với một chương trình và địa điểm học."
          : "Một số chương trình tiêu biểu tại UTH."}
      </p>
      <div className="course-fields" onChange={() => show(10)}>
        <label>
          Từ khóa
          <input
            className="field"
            type="search"
            placeholder="Tìm tên ngành hoặc mã…"
            value={term}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        {!tab && (
          <>
            <label>
              Chương trình
              <select
                className="field"
                value={track}
                onChange={(e) => choose(e.target.value)}
              >
                <option value="">Tất cả chương trình</option>
                {["Chuẩn", "Tiên tiến", "Tiếng Anh"].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              Nơi học
              <select
                className="field"
                value={campus}
                onChange={(e) => locate(e.target.value)}
              >
                <option value="">Tất cả địa điểm</option>
                <option>TP.HCM</option>
                <option>Vũng Tàu</option>
              </select>
            </label>
            <label>
              Điểm chuẩn tối đa
              <input
                type="number"
                className="field"
                min="0"
                inputMode="decimal"
                value={score}
                onChange={(e) => compare(e.target.value)}
                placeholder="Ví dụ 900"
              />
            </label>
          </>
        )}
      </div>
      <div className="catalog-title">
        <span aria-live="polite">
          {list.length} {tab ? "chương trình" : "mã xét tuyển"}
        </span>
        <button className="ink underline underline-offset-4" onClick={clear}>
          Xóa bộ lọc
        </button>
      </div>
      <div className="motion-box" ref={ref}>
        <div key={tab} className="course-results">
          {list.length === 0 && (
            <p>
              Không có kết quả phù hợp. Hãy thử từ khóa khác hoặc bỏ bớt bộ lọc.
            </p>
          )}
          {list
            .slice(0, limit)
            .map(({ name, slug, track, code, location, score }) => (
              <Link
                key={slug}
                href={"/tuyen-sinh/" + slug}
                prefetch={false}
                className="course-result"
              >
                <span>{code || track}</span>
                <h3>{name}</h3>
                {code && (
                  <>
                    <span>
                      {track} · {location}
                    </span>
                    <strong>{score} điểm</strong>
                  </>
                )}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
        </div>
      </div>
      {limit < list.length && (
        <button
          className="primary self-center"
          onClick={() => show(limit + 10)}
        >
          Xem thêm {Math.min(list.length - limit, 10)} mã ↓
        </button>
      )}
      {!tab && (
        <div className="course-sources">
          <a href={decision}>Bảng điểm chuẩn UTH ↗</a>
          <a href={bulletin}>Thông tin tuyển sinh chính thức ↗</a>
        </div>
      )}
    </section>
  );
}
