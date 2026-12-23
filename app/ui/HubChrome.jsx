import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  GraduationCap,
  Menu,
  Search,
  MapPin,
} from "lucide-react";
import { Brand } from "./Brand";
import { Navigation, Theme } from "./Navigation";
import { addresses, portal } from "../content";

export function HubHeader() {
  return (
    <header className="masthead sticky top-0 z-40 desktop-only">
      <div className="mast-inner max-w-7xl mx-auto px-6">
        <Link
          className="mast-brand"
          href="/hub"
          aria-label="Cổng thông tin UTH"
        >
          <Brand />
          <span>
            Cổng thông tin
            <small>Trường Đại học Giao thông vận tải TP.HCM</small>
          </span>
        </Link>
        <div className="mast-tools">
          <a href="/" data-back-experience="">
            <ArrowLeft size={16} /> Giới thiệu UTH
          </a>
          <button aria-label="Tìm kiếm" data-open-search="">
            <Search size={19} />
          </button>
          <a
            href="https://ut.edu.vn/en/"
            aria-label="English version"
            lang="en"
          >
            EN <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <Theme />
          <a
            className="primary"
            href={portal}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GraduationCap size={19} /> Cổng sinh viên
          </a>
        </div>
      </div>
      <Navigation />
    </header>
  );
}
export function MobileHeader() {
  return (
    <header className="masthead sticky top-0 z-40 mobile-only">
      <div className="mast-inner px-4">
        <Link href="/hub" aria-label="Cổng thông tin UTH">
          <Brand compact />
        </Link>
        <div className="mast-tools">
          <a href="/" data-back-experience="">
            <ArrowLeft size={16} /> Giới thiệu UTH
          </a>
          <button aria-label="Tìm kiếm" data-open-search="">
            <Search size={19} />
          </button>
          <button data-drawer="" aria-label="Mở menu UTH">
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
export function Contacts() {
  return (
    <footer id="hub-footer">
      <div className="max-w-7xl mx-auto px-6">
        <div className="footer-grid">
          <div>
            <Link href="/hub" aria-label="Cổng thông tin UTH">
              <Brand />
            </Link>
            <h2>
              Trường Đại học Giao thông vận tải
              <br />
              Thành phố Hồ Chí Minh
            </h2>
            <a href="mailto:ut-hcmc@ut.edu.vn">ut-hcmc@ut.edu.vn</a>
            <a href="tel:02835128986">Tuyển sinh · 028 3512 8986</a>
            <a href="tel:02838992862">Đào tạo · 028 3899 2862</a>
            <a href="tel:02838991373">Văn thư · 028 3899 1373</a>
          </div>
          <div>
            <h3>
              <Link href="/co-so-vat-chat">Các cơ sở của UTH →</Link>
            </h3>
            {addresses.map((address) => (
              <p key={address}>
                <MapPin size={15} aria-hidden="true" />
                {address}
              </p>
            ))}
          </div>
          <div>
            <h3>Kết nối với UTH</h3>
            <Link href="/don-vi">Danh bạ đơn vị</Link>
            <Link href="/phu-huynh">Dành cho phụ huynh</Link>
            <a href="https://www.facebook.com/TruongDHGiaothongvantaiTPHCM">
              Facebook <ArrowUpRight size={15} />
            </a>
            <a href="https://www.youtube.com/TruongDHGiaothongvantaiTPHCM">
              YouTube <ArrowUpRight size={15} />
            </a>
            <a href="https://ut.edu.vn/rss.php">
              RSS <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="footer-base">
          <span>
            Bản thiết kế tham khảo. Website chính thức tại{" "}
            <a href="https://ut.edu.vn/">ut.edu.vn ↗</a>
          </span>
          <a href="/" data-back-experience="">
            ← Giới thiệu UTH
          </a>
        </div>
      </div>
    </footer>
  );
}
