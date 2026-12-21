import { units } from "../records";
export function Overview() {
  return (
    <section
      className="p-6 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant flex flex-col gap-gutter-md"
      id="hub-units"
    >
      <div className="flex flex-wrap items-end justify-between gap-gutter-sm">
        <div>
          <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary">
            DANH BẠ 31 ĐƠN VỊ TRỰC THUỘC &amp; MẠNG LƯỚI LIÊN KẾT
          </span>
          <h2 className="font-headline text-headline-md">
            Các Viện, Khoa, Phòng ban &amp; Trung tâm UTH
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md font-body text-body-md">
        {[
          "Viện & Khoa chuyên môn",
          "Phòng ban chức năng",
          "Trung tâm & Tổ chức",
        ].map((heading, category) => (
          <a
            key={heading}
            className="p-4 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant"
            href="/don-vi"
          >
            <h3 className="font-title text-title-md text-light-primary dark:text-dark-primary mb-2">
              {heading}
            </h3>
            <p className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {units
                .filter((u) => u.category === category)
                .slice(0, 5)
                .map((u) => u.title.replace(/\s*\(xem cơ cấu tổ chức\)$/i, ""))
                .join(" · ")}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
