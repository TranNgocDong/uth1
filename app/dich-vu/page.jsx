import Detail from "../ui/Detail";
import { services } from "../content";

export default function Page() {
  return (
    <Detail index={4}>
      <section className="card grid gap-6 p-6 md:grid-cols-2 items-center">
        <div className="flex flex-col gap-3">
          <span className="eyebrow">
            XÁC MINH VĂN BẰNG &amp; CHỨNG CHỈ CHÍNH QUY
          </span>
          <h1 className="font-display text-display-md leading-tight">
            Tra cứu văn bằng tốt nghiệp UTH
          </h1>
          <p className="muted text-body-lg">
            Dành cho cựu sinh viên, nhà tuyển dụng và cơ quan quản lý kiểm tra
            tính hợp lệ của bằng Kỹ sư, Cử nhân, Thạc sĩ, Tiến sĩ và chứng chỉ
            do UTH cấp.
          </p>
        </div>
        <div className="bg-light-primary-container text-light-on-primary rounded-xl p-6 flex flex-col gap-4 items-start">
          <span className="text-accent font-mono text-mono-md">
            vanbang.ut.edu.vn
          </span>
          <a
            href={services[4][1]}
            className="primary !bg-accent !text-light-on-tertiary-container"
          >
            Kiểm tra văn bằng
          </a>
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <div>
          <span className="eyebrow">HỆ SINH THÁI TIỆN ÍCH TRỰC TUYẾN</span>
          <h2 className="font-headline text-headline-lg">
            Toàn bộ dịch vụ dành cho Sinh viên &amp; Cán bộ
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map(([label, url, Icon]) => (
            <a
              key={label}
              className="service-card card flex flex-col p-5 gap-2 text-title-md"
              href={url}
            >
              <span className="wash" aria-hidden="true" />
              <Icon size={24} className="ink" />
              {label}
            </a>
          ))}
        </div>
      </section>
    </Detail>
  );
}
