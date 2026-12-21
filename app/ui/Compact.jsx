export function QuickLinks() {
  return (
    <main className="px-4 py-6 flex flex-col gap-gutter-lg mobile-only">
      <section className="flex flex-col gap-gutter-sm">
        <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary">
          DỊCH VỤ TRỰC TUYẾN
        </span>
        <h2 className="font-headline text-headline-lg-mobile">
          Tiện ích &amp; Cổng sinh viên
        </h2>
        <div className="grid grid-cols-2 gap-gutter-sm">
          <a
            className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"
            href="https://portal.ut.edu.vn/"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[22px] text-light-primary"
            >
              school
            </span>
            <span className="font-title text-title-md">Cổng sinh viên</span>
          </a>
          <a
            className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"
            href="/tuyen-sinh"
            rel="noopener noreferrer"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[22px] text-light-primary"
            >
              how_to_reg
            </span>
            <span className="font-title text-title-md">Tuyển sinh</span>
          </a>
          <a
            className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"
            href="/dich-vu"
            rel="noopener noreferrer"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[22px] text-light-primary"
            >
              verified
            </span>
            <span className="font-title text-title-md">Tra cứu bằng</span>
          </a>
          <a
            className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"
            href="https://lic.ut.edu.vn/"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[22px] text-light-primary"
            >
              local_library
            </span>
            <span className="font-title text-title-md">Thư viện số</span>
          </a>
        </div>
      </section>
    </main>
  );
}
export function CompactFooter() {
  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface px-4 py-6 flex flex-col gap-gutter-sm mobile-only">
      <a
        className="font-title text-title-md text-accent"
        href="/hub#hub-footer"
      >
        Trường ĐH GTVT TP.HCM (UTH)
      </a>
      <p className="font-label text-label-sm text-light-on-primary/80">
        CS1: Số 2 Võ Oanh, P. Thạnh Mỹ Tây, TP.HCM · ĐT: 028 3899 1373
      </p>
      <button
        className="self-start px-4 py-2 rounded-full bg-accent text-light-on-tertiary-container font-label text-label-sm"
        data-back-experience=""
        type="button"
      >
        Quay lại UTH Experience
      </button>
    </footer>
  );
}
