import { ArrowUpRight, Plus } from "lucide-react";
import Detail from "../ui/Detail";
import { services } from "../content";
import { servicePaths } from "../records";
import { guides } from "../guides";

const descriptions = [
  "Đăng ký học phần và xem kết quả học tập.",
  "Xem phương thức xét tuyển và thông báo theo từng đợt.",
  "Tra lịch đăng ký, quy chế và biểu mẫu học vụ.",
  "Đọc điều kiện và chuẩn bị hồ sơ học bổng.",
  "Đối chiếu thông tin bằng tốt nghiệp hoặc chứng chỉ.",
  "Tìm thông tin xét công nhận chức danh giáo sư, phó giáo sư.",
  "Cài ứng dụng để sử dụng thẻ sinh viên điện tử.",
  "Tìm sách, giáo trình và các bộ sưu tập số.",
  "Gửi yêu cầu đến đơn vị phụ trách.",
  "Xem thông tin tuyển sinh thạc sĩ và tiến sĩ.",
  "Tìm chương trình đào tạo thường xuyên và lịch tuyển sinh.",
  "Tìm hiểu chương trình liên kết và trường đối tác.",
  "Mở hộp thư điện tử của trường.",
  "Theo dõi thông báo chung do UTH công bố.",
];

export const metadata = { title: "Tra cứu và dịch vụ sinh viên | UTH Hub" };
export default function Page() {
  return (
    <Detail index={4}>
      <section className="card grid gap-6 p-6 md:grid-cols-2 items-center">
        <div className="flex flex-col gap-3">
          <span className="eyebrow">Học vụ</span>
          <h1 className="font-display text-display-md leading-tight">
            Tra cứu văn bằng và chứng chỉ UTH
          </h1>
          <p className="muted text-body-lg">
            Chuẩn bị số hiệu văn bằng, chứng chỉ hoặc họ tên người được cấp. Bạn
            sẽ nhập thông tin và xem kết quả trực tiếp trên hệ thống của trường.
          </p>
        </div>
        <div className="bg-light-primary-container text-light-on-primary rounded-xl p-6 flex flex-col gap-4 items-start">
          <span className="text-accent font-mono text-mono-md">
            verify.uth.edu.vn
          </span>
          <ol className="list-decimal pl-5 space-y-2 text-body-md marker:text-accent">
            <li>Chọn bậc đào tạo hoặc loại chứng chỉ.</li>
            <li>Nhập số hiệu hoặc họ tên cần tra cứu.</li>
            <li>Điền mã bảo vệ rồi chọn “Tra cứu ngay”.</li>
          </ol>
          <a
            href={services[4][1]}
            className="primary !bg-accent !text-light-on-tertiary-container"
          >
            Mở cổng tra cứu <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>
      <section
        id="huong-dan"
        className="support-guide grid lg:grid-cols-3 items-start gap-6"
      >
        <div className="flex flex-col gap-3 items-start">
          <span className="eyebrow">Sinh viên</span>
          <h2 className="font-headline text-headline-lg">
            Hướng dẫn thường dùng
          </h2>
          <p className="muted text-body-md">
            Chọn việc bạn cần làm để xem từng bước và mở đúng cổng của trường.
          </p>
          <a
            href={services[8][1]}
            className="ink text-label-lg inline-flex gap-1 items-center"
          >
            Gửi yêu cầu hỗ trợ <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="lg:col-span-2 card px-5">
          {guides.map(({ id, title, body, actions }) => (
            <details key={id} id={id} className="guide">
              <summary className="text-title-md">
                {title}
                <Plus size={18} aria-hidden="true" />
              </summary>
              <div className="flex flex-col gap-4 pb-5">
                <p className="text-body-md muted">{body}</p>
                <div className="flex flex-wrap gap-2">
                  {actions.map(([label, url], i) => (
                    <a key={url} className={i ? "chip" : "primary"} href={url}>
                      {label}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
      <section id="tien-ich" className="flex flex-col gap-4">
        <div>
          <span className="eyebrow">Tiện ích</span>
          <h2 className="font-headline text-headline-lg">
            Dịch vụ dành cho sinh viên và cán bộ
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map(([label, , Icon], i) => (
            <a
              key={label}
              className="service-card card flex flex-col p-5 gap-2 text-title-md"
              href={servicePaths[i]}
            >
              <span className="wash" aria-hidden="true" />
              <Icon size={24} className="ink" />
              {label}
              <span className="text-body-md muted">{descriptions[i]}</span>
            </a>
          ))}
        </div>
      </section>
    </Detail>
  );
}
