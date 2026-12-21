export function DesktopIntro() {
  return (
    <div
      className="min-h-[1024px] bg-light-on-tertiary-container text-light-on-primary desktop-only"
      id="uth-experience"
    >
      <div className="story-stage">
        <header className="sticky top-0 z-50 bg-light-on-tertiary-container/85 backdrop-blur-md border-b border-light-on-primary/15">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-gutter-md">
            <a className="flex items-center gap-gutter-sm" href="#exp-hero">
              <div className="w-10 h-10 rounded-md bg-accent text-light-on-tertiary-container flex items-center justify-center shrink-0">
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
                <span className="font-title text-title-md text-light-on-primary tracking-tight">
                  UTH
                </span>
                <span className="font-mono text-mono-md text-accent/90">
                  TWO EXPERIENCES
                </span>
              </div>
            </a>
            <nav
              aria-label="Điều hướng UTH Experience"
              className="hidden lg:flex items-center gap-gutter-md font-label text-label-lg text-light-on-primary/85"
            >
              <a
                className="hover:text-accent transition-colors"
                href="#topic-01"
              >
                01 Thương hiệu
              </a>
              <a
                className="hover:text-accent transition-colors"
                href="#topic-03"
              >
                03 Lịch sử
              </a>
              <a
                className="hover:text-accent transition-colors"
                href="#topic-04"
              >
                04 Đào tạo
              </a>
              <a
                className="hover:text-accent transition-colors"
                href="#topic-05"
              >
                05 Khoa học
              </a>
              <a
                className="hover:text-accent transition-colors"
                href="#topic-07"
              >
                07 Sinh viên
              </a>
            </nav>
            <div className="flex items-center gap-gutter-sm">
              <button
                aria-label="Tìm kiếm toàn website"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-on-primary/20 text-light-on-primary hover:border-accent transition-colors"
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
                className="px-3 h-10 rounded-full border border-light-on-primary/20 font-mono text-mono-md text-light-on-primary hover:border-accent transition-colors inline-flex items-center"
                data-lang-toggle=""
                href="https://ut.edu.vn/en/"
                type="button"
              >
                VI / EN
              </a>
              <a
                className="inline-flex items-center gap-gutter-xs px-5 py-2 rounded-full bg-accent text-light-on-tertiary-container font-label text-label-lg hover:opacity-90 transition-opacity"
                data-launch-hub=""
                href="#uth-hub"
              >
                <span>Bắt đầu</span>
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[18px]"
                >
                  arrow_forward
                </span>
              </a>
              <a
                className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full border border-accent/60 text-accent font-label text-label-lg hover:bg-accent hover:text-light-on-tertiary-container transition-colors"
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
        </header>

        <section
          className="relative min-h-[1024px] flex items-center overflow-hidden border-b border-light-on-primary/15"
          id="exp-hero"
        >
          <div className="story-photo absolute inset-0">
            <img
              alt="Khuôn viên Trường Đại học Giao thông vận tải TP.HCM"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
              decoding="async"
              fetchPriority="high"
              src="/uth/6.webp"
            />
            <div className="absolute inset-0 bg-linear-to-r from-light-on-tertiary-container/95 via-light-on-tertiary-container/75 to-light-on-tertiary-container/40"></div>
          </div>
          <div className="story-copy relative z-10 max-w-7xl mx-auto px-6 py-20 w-full grid grid-cols-12 gap-gutter-xl items-center">
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-md text-accent tracking-widest">
                TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM · EST. 1988
              </span>
              <h1 className="font-display text-display-lg text-light-on-primary leading-none">
                Kiến thức – Kỹ năng
                <br />
                Sáng tạo – Hội nhập
              </h1>
              <p className="font-body text-body-lg text-light-on-primary/85 max-w-2xl">
                Hai không gian trải nghiệm dành cho UTH: khám phá câu chuyện bản
                sắc 38 năm tiên phong giao thông vận tải, hàng hải và đường sắt
                tốc độ cao, hoặc bước ngay vào UTH Hub để tra cứu và sử dụng mọi
                dịch vụ đại học.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <a
                  className="inline-flex items-center gap-gutter-sm px-7 py-3.5 rounded-full bg-accent text-light-on-tertiary-container font-label text-label-lg shadow-xl hover:opacity-95 transition-transform active:scale-95"
                  data-launch-hub=""
                  href="#uth-hub"
                  id="start-hub-btn"
                >
                  <span>Bắt đầu · Vào UTH Hub</span>
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[20px]"
                  >
                    rocket_launch
                  </span>
                </a>
                <button
                  className="inline-flex items-center gap-gutter-sm px-6 py-3.5 rounded-full border border-light-on-primary/35 text-light-on-primary font-label text-label-lg hover:border-accent transition-colors"
                  id="watch-film-btn"
                  type="button"
                >
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[20px]"
                  >
                    play_circle
                  </span>
                  <span>Xem phim giới thiệu</span>
                </button>
                <a
                  className="inline-flex items-center gap-gutter-xs px-5 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
                  href="https://portal.ut.edu.vn/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>Cổng sinh viên</span>
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[18px]"
                  >
                    open_in_new
                  </span>
                </a>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-gutter-md">
              <div className="p-6 rounded-xl bg-light-primary-container/90 border border-accent/30 flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-md text-accent">
                  CHỈ DẪN HÀNH TRÌNH
                </span>
                <p className="font-title text-title-lg text-light-on-primary">
                  Cuộn xuống để khám phá 9 chủ đề UTH
                </p>
                <p className="font-body text-body-md text-light-on-primary/80">
                  Hoặc nhấn nút <strong>Bắt đầu</strong> bất cứ lúc nào để
                  chuyển sang không gian thông tin UTH Hub.
                </p>
                <a
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-accent pt-1"
                  href="#topic-01"
                >
                  <span>Bắt đầu cuộn khám phá</span>
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[18px]"
                  >
                    south
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-20">
          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-01"
          >
            <div className="story-photo story-extra" aria-hidden="true">
              <img src="/uth/7.webp" alt="" loading="lazy" decoding="async" />
              <svg
                className="story-mark"
                fill="none"
                viewBox="0 0 36 36"
                stroke="currentColor"
                strokeWidth=".32"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  pathLength="1"
                  d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
                />
                <path
                  pathLength="1"
                  d="M11 13H25M18 13V25M13 21C15.5 23.5 20.5 23.5 23 21"
                />
              </svg>
            </div>
            <div className="story-copy contents">
              <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-md text-accent">
                  01 / 09 · NHẬN DIỆN THƯƠNG HIỆU UTH
                </span>
                <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                  Biểu tượng lục giác &amp; Hải trình tri thức
                </h2>
                <p className="font-body text-body-lg text-light-on-primary/80">
                  Khối lục giác UTH kết tinh sự vững chãi của công trình cầu
                  đường, nhịp chuyển động của đường sắt và mũi tàu vươn ra biển
                  lớn, định hình bản sắc đại học công lập trọng điểm phía Nam.
                </p>
              </div>
              <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-gutter-md">
                <div className="p-6 rounded-xl bg-light-primary-container border border-light-on-primary/15 flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-md text-accent">
                    TRIẾT LÝ GIÁO DỤC
                  </span>
                  <h3 className="font-title text-title-lg">
                    Kiến thức – Kỹ năng – Sáng tạo – Hội nhập
                  </h3>
                </div>
                <div className="p-6 rounded-xl bg-light-primary-container border border-light-on-primary/15 flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-md text-accent">
                    TÊN TIẾNG ANH
                  </span>
                  <h3 className="font-title text-title-lg">
                    University of Transport Ho Chi Minh City
                  </h3>
                </div>
              </div>
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-02"
          >
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Giảng viên và sinh viên UTH trong hoạt động học thuật"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/5.webp"
              />
            </div>
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                02 / 09 · CON NGƯỜI UTH
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                Những người mở đường hạ tầng
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Hơn 31 đơn vị trực thuộc cùng đội ngũ giáo sư, tiến sĩ, kỹ sư
                tâm huyết đồng hành cùng hàng chục nghìn sinh viên kiến tạo các
                công trình trọng điểm quốc gia.
              </p>
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-03"
          >
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                03 / 09 · LỊCH SỬ HÌNH THÀNH
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                1988 – 2026: Hành trình 38 năm
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Từ Phân hiệu Đại học Hàng hải (1988) đến quyết định thành lập
                Trường Đại học Giao thông vận tải TP.HCM (2001) và tiên phong
                thành lập Viện Đường sắt tốc độ cao (2025).
              </p>
            </div>
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Dấu mốc lịch sử hình thành UTH từ năm 1988"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/1.webp"
              />
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-04"
          >
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Phòng mô phỏng đào tạo chuyên ngành tại UTH"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/3.webp"
              />
            </div>
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                04 / 09 · ĐÀO TẠO CHUYÊN MÔN
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                Đào tạo đa trình độ gắn liền thực tiễn
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Từ đại học chính quy, sau đại học đến liên kết quốc tế trong các
                lĩnh vực: Hàng hải, Đường sắt tốc độ cao &amp; Metro, Logistics,
                Xây dựng cầu đường, Cơ khí và CNTT.
              </p>
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-05"
          >
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                05 / 09 · KHOA HỌC &amp; CÔNG NGHỆ
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                Đường sắt tốc độ cao &amp; Vật liệu xanh
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Tiên phong vận hành phòng mô phỏng điều khiển khai thác đường
                sắt tốc độ cao đầu tiên tại Việt Nam và chuyển giao công nghệ
                cho doanh nghiệp hạ tầng.
              </p>
            </div>
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Nghiên cứu và mô phỏng đường sắt tốc độ cao tại UTH"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/lab.avif"
              />
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-06"
          >
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Tàu phục vụ đào tạo hàng hải tại UTH"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/0.webp"
              />
            </div>
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                06 / 09 · HỢP TÁC QUỐC TẾ
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                Thành viên IAMU &amp; Mạng lưới toàn cầu
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Kết nối sâu rộng với Hiệp hội các trường Đại học Hàng hải Quốc
                tế (IAMU), mạng lưới STINET và các trường đại học đối tác tại
                Nhật Bản, Hàn Quốc, châu Âu.
              </p>
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-07"
          >
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                07 / 09 · ĐỜI SỐNG SINH VIÊN
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                Năng động với 30+ câu lạc bộ
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Môi trường rèn luyện học thuật, nghiên cứu khoa học, văn hóa –
                thể thao, tình nguyện cộng đồng cùng hệ thống học bổng và cơ hội
                việc làm rộng mở.
              </p>
            </div>
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Hoạt động sinh viên năng động tại UTH"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth0.webp"
              />
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-08"
          >
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Một cơ sở đào tạo của UTH"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/2.webp"
              />
            </div>
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                08 / 09 · CƠ SỞ VẬT CHẤT
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                Hệ thống 6 cơ sở TP.HCM &amp; Đồng Nai
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Giảng đường thông minh, thư viện số, phòng thí nghiệm chuyên sâu
                và khu thực hành cảng biển – đường sắt phục vụ học tập và nghiên
                cứu.
              </p>
            </div>
          </article>

          <article
            className="p-10 rounded-xl bg-light-primary-container border border-accent/40 text-center flex flex-col items-center gap-gutter-md"
            id="topic-09"
          >
            <div className="story-photo story-extra" aria-hidden="true">
              <img src="/uth/6.webp" alt="" loading="lazy" decoding="async" />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                09 / 09 · BƯỚC VÀO KHÔNG GIAN CHỨC NĂNG
              </span>
              <h2 className="font-display text-display-md text-light-on-primary leading-tight">
                Sẵn sàng khám phá UTH Hub
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/85 max-w-2xl">
                Truy cập toàn bộ 8 nhóm danh mục, 57 mục con, 31 đơn vị trực
                thuộc, dịch vụ trực tuyến, tin tức – thông báo và Cổng sinh viên
                chỉ với một chạm.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-2">
                <a
                  className="inline-flex items-center gap-gutter-sm px-8 py-4 rounded-full bg-accent text-light-on-tertiary-container font-label text-label-lg hover:opacity-95 transition-transform active:scale-95"
                  data-launch-hub=""
                  href="#uth-hub"
                >
                  <span>Bắt đầu · Mở UTH Hub</span>
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[20px]"
                  >
                    arrow_forward
                  </span>
                </a>
                <a
                  className="inline-flex items-center gap-gutter-xs px-6 py-4 rounded-full border border-light-on-primary/35 text-light-on-primary font-label text-label-lg hover:border-accent transition-colors"
                  href="https://portal.ut.edu.vn/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>Cổng sinh viên</span>
                </a>
              </div>
            </div>
          </article>
        </div>
        <div className="story-progress" aria-hidden="true" />
      </div>
    </div>
  );
}
export function MobileIntro() {
  return (
    <div
      className="min-h-[884px] bg-light-on-tertiary-container text-light-on-primary mobile-only"
      id="m-experience"
    >
      <div className="story-stage">
        <header className="sticky top-0 z-50 bg-light-on-tertiary-container/90 backdrop-blur-md border-b border-light-on-primary/15 px-4 py-2.5 flex items-center justify-between gap-gutter-sm">
          <a className="flex items-center gap-gutter-xs" href="#exp-hero">
            <div className="w-9 h-9 rounded-md bg-accent text-light-on-tertiary-container flex items-center justify-center shrink-0">
              <svg
                aria-hidden="true"
                className="w-5 h-5"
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
            <span className="font-title text-title-md">UTH</span>
          </a>
          <div className="flex items-center gap-gutter-xs">
            <a
              className="px-4 h-11 rounded-full bg-accent text-light-on-tertiary-container font-label text-label-sm"
              data-launch-hub=""
              href="#uth-hub"
            >
              Bắt đầu
            </a>
            <a
              className="inline-flex items-center gap-gutter-xs px-3.5 h-11 rounded-full border border-accent/60 text-accent font-label text-label-sm"
              href="https://portal.ut.edu.vn/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>Cổng SV</span>
            </a>
            <button
              aria-label="Mở menu"
              className="w-11 h-11 rounded-full border border-light-on-primary/25 flex items-center justify-center"
              id="open-mob-menu"
              type="button"
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[20px]"
              >
                menu
              </span>
            </button>
          </div>
        </header>

        <section
          className="relative min-h-[689px] flex items-end overflow-hidden border-b border-light-on-primary/15"
          id="m-hero"
        >
          <div className="story-photo absolute inset-0">
            <img
              alt="Khuôn viên UTH"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
              decoding="async"
              fetchPriority="high"
              src="/uth/6.webp"
            />
            <div className="absolute inset-0 bg-linear-to-t from-light-on-tertiary-container via-light-on-tertiary-container/70 to-transparent"></div>
          </div>
          <div className="story-copy relative z-10 px-4 py-10 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-md text-accent">
              UTH · TWO EXPERIENCES
            </span>
            <h1 className="font-display text-display-lg-mobile text-light-on-primary leading-tight">
              Kiến thức – Kỹ năng – Sáng tạo – Hội nhập
            </h1>
            <p className="font-body text-body-md text-light-on-primary/85">
              Trường Đại học Giao thông vận tải TP.HCM — Khám phá câu chuyện 9
              chặng hoặc bước ngay vào UTH Hub.
            </p>
            <div className="flex flex-wrap gap-gutter-sm pt-2">
              <a
                className="px-6 py-3 rounded-full bg-accent text-light-on-tertiary-container font-label text-label-lg"
                data-launch-hub=""
                href="#uth-hub"
              >
                Bắt đầu · Vào UTH Hub
              </a>
              <a
                className="px-5 py-3 rounded-full border border-light-on-primary/35 font-label text-label-lg"
                href="#topic-01"
              >
                Cuộn khám phá ↓
              </a>
            </div>
          </div>
        </section>

        <div className="px-4 py-10 flex flex-col gap-10">
          <article className="flex flex-col gap-gutter-xs" id="m-topic-01">
            <div className="story-photo story-extra" aria-hidden="true">
              <img src="/uth/7.webp" alt="" loading="lazy" decoding="async" />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                01 / 09 · NHẬN DIỆN THƯƠNG HIỆU
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Biểu tượng lục giác &amp; Hải trình tri thức
              </h2>
              <p className="font-body text-body-md text-light-on-primary/80">
                Bản sắc đại học công lập trọng điểm về giao thông vận tải, hàng
                hải và logistics.
              </p>
            </div>
          </article>
          <article className="flex flex-col gap-gutter-sm" id="m-topic-02">
            <div className="story-photo contents">
              <img
                alt="Con người UTH"
                className="w-full h-44 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/5.webp"
              />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                02 / 09 · CON NGƯỜI UTH
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Những người mở đường hạ tầng
              </h2>
              <p className="font-body text-body-md text-light-on-primary/80">
                31 đơn vị trực thuộc cùng đội ngũ giảng viên và sinh viên bản
                lĩnh.
              </p>
            </div>
          </article>
          <article className="flex flex-col gap-gutter-sm" id="m-topic-03">
            <div className="story-photo contents">
              <img
                alt="Lịch sử UTH 1988"
                className="w-full h-44 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/1.webp"
              />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                03 / 09 · LỊCH SỬ 1988 – 2026
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Hành trình 38 năm phát triển
              </h2>
              <p className="font-body text-body-md text-light-on-primary/80">
                Từ Phân hiệu Hàng hải (1988) đến ĐH GTVT TP.HCM (2001) và Viện
                Đường sắt tốc độ cao (2025).
              </p>
            </div>
          </article>
          <article className="flex flex-col gap-gutter-sm" id="m-topic-04">
            <div className="story-photo contents">
              <img
                alt="Đào tạo và Khoa học công nghệ UTH"
                className="w-full h-44 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/lab.avif"
              />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                04 – 05 / 09 · ĐÀO TẠO &amp; CÔNG NGHỆ
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Đường sắt tốc độ cao, Hàng hải &amp; Logistics
              </h2>
              <p className="font-body text-body-md text-light-on-primary/80">
                Phòng mô phỏng điều khiển khai thác đường sắt hiện đại đầu tiên
                tại Việt Nam.
              </p>
            </div>
          </article>
          <article className="flex flex-col gap-gutter-sm" id="m-topic-06">
            <div className="story-photo contents">
              <img
                alt="Hoạt động sinh viên UTH"
                className="w-full h-44 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth0.webp"
              />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                06 – 08 / 09 · QUỐC TẾ, SINH VIÊN &amp; 6 CƠ SỞ
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Thành viên IAMU &amp; 30+ Câu lạc bộ
              </h2>
              <p className="font-body text-body-md text-light-on-primary/80">
                Môi trường học thuật năng động tại 6 cơ sở TP.HCM và Đồng Nai.
              </p>
            </div>
          </article>
          <article
            className="p-6 rounded-xl bg-light-primary-container border border-accent/40 text-center flex flex-col items-center gap-gutter-sm"
            id="m-topic-09"
          >
            <div className="story-photo story-extra" aria-hidden="true">
              <img src="/uth/6.webp" alt="" loading="lazy" decoding="async" />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                09 / 09 · CHUYỂN KHÔNG GIAN
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Bước vào UTH Hub
              </h2>
              <a
                className="w-full py-3 rounded-full bg-accent text-light-on-tertiary-container font-label text-label-lg"
                data-launch-hub=""
                href="#uth-hub"
              >
                Bắt đầu · Mở UTH Hub
              </a>
            </div>
          </article>
        </div>
        <div className="story-progress" aria-hidden="true" />
      </div>
    </div>
  );
}
