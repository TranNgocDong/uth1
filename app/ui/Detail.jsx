import { Brand } from "./Brand";
import Link from "next/link";
import { pages } from "../records";
import { portal } from "../content";
import { Theme, Icon } from "./Navigation";
const titles = [
  "",
  "TUYỂN SINH & ĐÀO TẠO",
  "DANH BẠ 31 ĐƠN VỊ",
  "TIN TỨC & THÔNG BÁO",
  "TRA CỨU & DỊCH VỤ",
];
export default function Detail({ index, children }) {
  return (
    <div className="paper detail min-h-svh flex flex-col">
      <header className="sticky top-0 z-40 surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4 border-b border-light-outline-variant">
          <Link className="flex items-center gap-4" href="/hub">
            <Brand />
            <div className="flex flex-col">
              <span className="text-title-md ink">
                UTH HUB · {titles[index]}
              </span>
              <span className="font-mono text-mono-md muted max-lg:hidden">
                TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM
              </span>
            </div>
          </Link>
          <div className="flex items-center gap-2 shrink-0">
            <Link href="/" className="chip experience-link">
              <Icon>arrow_back</Icon> UTH Two Experiences
            </Link>
            {index === 1 && (
              <span className="max-lg:hidden">
                <Theme />
              </span>
            )}
            <a className="primary portal" href={portal}>
              <Icon>school</Icon>
              <span className="max-sm:hidden">Cổng sinh viên</span>
              <span className="sm:hidden">Cổng SV</span>
            </a>
            <button data-drawer className="lg:hidden" aria-label="Mở menu">
              <Icon>menu</Icon>
            </button>
          </div>
        </div>
        <nav className="max-w-7xl mx-auto px-6 flex justify-between gap-1 py-2 text-label-lg overflow-auto">
          {pages.map(([label, path], k) => (
            <Link
              className={
                "py-2 px-3 rounded-md whitespace-nowrap " +
                (index === k ? "selected" : "")
              }
              key={path}
              href={path}
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 flex flex-col gap-12">
        {children}
      </main>
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface text-label-sm">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4">
          <p>
            © 2026 Trường Đại học Giao thông vận tải TP.HCM (UTH) ·{" "}
            {pages[index][0]}
          </p>
          <Link className="text-accent" href="/">
            Quay lại UTH – Two Experiences
          </Link>
        </div>
      </footer>
    </div>
  );
}
