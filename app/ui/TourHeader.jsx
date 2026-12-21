import Link from "next/link";
import { Search, ArrowUpRight, Menu } from "lucide-react";
import { portal } from "../content";

export default function TourHeader({ hub = false }) {
  return (
    <header className="tour-header">
      <a
        className="tour-brand"
        href={hub ? "/" : "#top"}
        aria-label="Trang giới thiệu UTH"
        data-tour-switch={hub || undefined}
      >
        <img src="/uth-logo.png" alt="UTH" />
      </a>
      {hub && (
        <nav aria-label="Điều hướng UTH Hub">
          <Link href="/" data-tour-switch>
            Giới thiệu
          </Link>
          <a href="#hub-news">Bảng tin</a>
          <a href="#hub-services">Dịch vụ</a>
          <a href="#hub-units">Liên kết</a>
        </nav>
      )}
      <div className="tour-actions">
        {!hub && (
          <Link className="tour-hub-link" href="/hub" data-tour-switch>
            UTH Hub <ArrowUpRight size={14} />
          </Link>
        )}
        <button type="button" aria-label="Tìm kiếm" data-open-search>
          <Search />
        </button>
        <a
          href={portal}
          target="_blank"
          rel="noopener noreferrer"
          className="tour-student"
        >
          Cổng sinh viên
          <ArrowUpRight />
        </a>
        <button aria-label="Mở menu" type="button" data-drawer>
          <Menu />
        </button>
      </div>
    </header>
  );
}
