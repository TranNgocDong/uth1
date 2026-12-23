import { ArrowUpRight } from "lucide-react";
import Detail from "../ui/Detail";
import { services } from "../content";

export const metadata = { title: "Tra cứu văn bằng và chứng chỉ | UTH" };
export default function Page() {
  return (
    <Detail index={4} section="Tra cứu văn bằng và chứng chỉ">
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
    </Detail>
  );
}
