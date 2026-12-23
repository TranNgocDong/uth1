import { Navigation, Theme } from "./Navigation";
export function HubHeader() {
  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant desktop-only">
      <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap lg:flex-nowrap items-center justify-between gap-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="flex items-center gap-gutter-md">
          <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
            <svg
              aria-hidden="true"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 36 36"
            >
              <path
                d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
                stroke="currentColor"
                strokeWidth="2.2"
              ></path>
              <path
                d="M11 13H25M18 13V25M13 21C15.5 23.5 20.5 23.5 23 21"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.2"
              ></path>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-light-primary dark:text-dark-primary">
              UTH HUB · CỔNG THÔNG TIN
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <a
            href="/"
            className="gap-gutter-xs px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container font-label text-label-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors inline-flex items-center"
            data-back-experience=""
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[18px]"
            >
              arrow_back
            </span>
            <span>Quay lại UTH Experience</span>
          </a>
          <button
            aria-label="Tìm kiếm"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
            data-open-search=""
            type="button"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[20px]"
            >
              search
            </span>
          </button>
          <a
            className="px-3 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-md inline-flex items-center"
            data-lang-toggle=""
            href="https://ut.edu.vn/en/"
            type="button"
          >
            VI / EN
          </a>
          <Theme />
          <a
            className="inline-flex items-center gap-gutter-xs px-5 py-2 rounded-full bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary font-label text-label-lg hover:opacity-90"
            href="https://portal.ut.edu.vn/"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[18px]"
            >
              school
            </span>
            <span>Cổng sinh viên</span>
          </a>
        </div>
      </div>

      <Navigation />
    </header>
  );
}
export function MobileHeader() {
  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-gutter-sm mobile-only">
      <button
        className="flex flex-col text-left"
        data-drawer=""
        aria-label="Mở menu UTH Hub"
      >
        <span className="font-title text-title-md text-light-primary dark:text-dark-primary">
          UTH HUB
        </span>
        <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          PORTAL · 8 NHÓM MENU
        </span>
      </button>
      <div className="flex items-center gap-gutter-xs">
        <a
          href="/"
          className="px-3 h-11 rounded-full border border-light-outline-variant font-label text-label-sm inline-flex items-center"
          data-back-experience=""
        >
          Experience
        </a>
        <a
          className="px-4 h-11 rounded-full bg-light-secondary text-light-on-secondary inline-flex items-center font-label text-label-sm"
          href="https://portal.ut.edu.vn/"
          rel="noopener noreferrer"
          target="_blank"
        >
          Cổng SV
        </a>
      </div>
    </header>
  );
}
export function Contacts() {
  return (
    <footer
      className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-outline-variant"
      id="hub-footer"
    >
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-12 gap-gutter-lg">
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-accent">
            Trường Đại học Giao thông vận tải TP.HCM (UTH)
          </h2>
          <p className="font-body text-body-md text-light-on-primary/80">
            Tuyển sinh: <a href="tel:02835128986">028 3512 8986</a> · Đào tạo:{" "}
            <a href="tel:02838992862">028 3899 2862</a> · Văn thư:{" "}
            <a href="tel:02838991373">028 3899 1373</a>
          </p>
          <p className="font-body text-body-md text-light-on-primary/80">
            Email: <a href="mailto:uth-hcmc@ut.edu.vn">uth-hcmc@ut.edu.vn</a> ·
            Website: <a href="https://ut.edu.vn/">https://ut.edu.vn/</a>
          </p>
          <div className="flex items-center gap-gutter-sm pt-2 font-label text-label-sm text-accent">
            <a href="https://www.facebook.com/TruongDHGiaothongvantaiTPHCM">
              Facebook
            </a>
            <span>·</span>
            <a href="https://www.youtube.com/TruongDHGiaothongvantaiTPHCM">
              YouTube
            </a>
            <span>·</span>
            <a href="https://ut.edu.vn/rss.php">RSS</a>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-xs font-label text-label-sm text-light-on-primary/85">
          <h3 className="font-title text-title-md text-light-on-primary mb-1">
            Hệ thống 6 cơ sở đào tạo
          </h3>
          <p>CS1: Số 2, đường Võ Oanh, P. Thạnh Mỹ Tây, TP.HCM</p>
          <p>CS2: Số 10, đường số 12, P. An Khánh, TP.HCM</p>
          <p>CS3: Số 70, đường Tô Ký, P. Trung Mỹ Tây, TP.HCM</p>
          <p>CS4: Số 17, đường 3 tháng 2, P. Phước Thắng, TP.HCM</p>
          <p>CS5: Số 33, đường Đào Trí, P. Phú Thuận, TP.HCM</p>
          <p>CS6: Cơ sở thực hành Đồng Nai, xã Bình An, TP. Đồng Nai</p>
        </div>
        <div className="col-span-12 lg:col-span-3 flex flex-col items-start lg:items-end justify-between gap-gutter-md">
          <a
            href="/"
            className="px-5 py-2.5 rounded-full bg-accent text-light-on-tertiary-container font-label text-label-lg inline-flex items-center"
            data-back-experience=""
          >
            Quay lại UTH Experience
          </a>
          <a
            className="px-4 py-2 rounded-full border border-light-on-primary/30 font-label text-label-sm text-light-on-primary"
            href="#uth-hub"
          >
            Quay về đầu UTH Hub ↑
          </a>
          <p className="font-label text-label-sm text-light-on-primary/70">
            © 2026 Bản quyền Trường ĐH GTVT TP.HCM
          </p>
        </div>
      </div>
    </footer>
  );
}
