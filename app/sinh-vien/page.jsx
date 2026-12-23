import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Detail from "../ui/Detail";
import { portal, services } from "../content";

export const metadata = {
  title: "Sinh viên | UTH",
  description:
    "Đăng ký học phần, tìm hướng dẫn học vụ, học bổng và các kênh hỗ trợ sinh viên UTH.",
};

const groups = [
  {
    heading: "Học tập",
    links: [
      ["Đăng ký học phần", "/dich-vu#hoc-phan"],
      ["Học phí và thanh toán", "/dich-vu#hoc-phi"],
      ["Học bổng", "/hoc-bong"],
      ["Thư viện số", "/dich-vu#thu-vien"],
    ],
  },
  {
    heading: "Thủ tục và hỗ trợ",
    links: [
      ["Xin giấy xác nhận", "/dich-vu#giay-to"],
      ["Thẻ sinh viên điện tử", "/dich-vu#the-sinh-vien"],
      ["Gửi yêu cầu hỗ trợ", services[8][1]],
      ["Dịch vụ trực tuyến", "/dich-vu"],
    ],
  },
  {
    heading: "Đời sống sinh viên",
    links: [
      ["Thông báo của trường", "/thong-bao"],
      ["Thể thao và nghiên cứu", "/doi-song-sinh-vien"],
      ["Tin tức và sự kiện", "/tin-tuc"],
      ["Đường đến các cơ sở", "/co-so-vat-chat"],
    ],
  },
];

export default function Page() {
  return (
    <Detail index={7}>
      <section className="lead-story grid items-center gap-6 md:grid-cols-2">
        <div className="flex flex-col items-start gap-4">
          <h1 className="font-display text-display-md">Sinh viên UTH</h1>
          <p className="muted text-body-lg max-w-md">
            Vào Cổng sinh viên để xem lịch học, đăng ký học phần và tra cứu kết
            quả học tập.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a className="primary" href={portal}>
              Cổng sinh viên <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <Link
              className="ink text-label-lg underline underline-offset-4"
              href="/dich-vu#mat-khau"
            >
              Quên mật khẩu?
            </Link>
          </div>
        </div>
        <Link href="/doi-song-sinh-vien" className="news-window">
          <img
            src="/uth/uth-students.webp"
            alt="Đời sống sinh viên UTH tại ngày khai mạc giải bóng đá của trường"
          />
        </Link>
      </section>
      <div className="grid gap-8 lg:grid-cols-3">
        {groups.map(({ heading, links }) => (
          <section key={heading} className="course-results">
            <h2 className="text-title-lg ink py-5">{heading}</h2>
            {links.map(([title, href]) => {
              const Icon = href.startsWith("/") ? ArrowRight : ArrowUpRight;
              return (
                <Link
                  href={href}
                  key={href}
                  className="flex gap-3 items-center justify-between border-b border-[var(--line)] py-3 hover:underline underline-offset-4"
                >
                  {title}
                  <Icon size={17} className="ink" aria-hidden="true" />
                </Link>
              );
            })}
          </section>
        ))}
      </div>
    </Detail>
  );
}
