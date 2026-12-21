import TourHeader from "../ui/TourHeader";
import TourPortal from "../ui/TourPortal";
import PortalSearch from "../ui/PortalSearch";

export default function Hub() {
  return (
    <div className="uth-hub" id="uth-hub">
      <TourHeader hub />
      <main>
        <section className="hub-welcome">
          <div className="tour-wrap">
            <span className="tour-kicker">UTH Hub</span>
            <h1>Xin chào, bạn cần gì?</h1>
            <PortalSearch />
            <nav aria-label="Truy cập nhanh">
              <a href="#hub-services">Dịch vụ</a>
              <a href="#hub-news">Bảng tin</a>
              <a href="/don-vi">31 đơn vị</a>
              <a href="#hub-footer">Liên hệ</a>
            </nav>
          </div>
        </section>
        <TourPortal />
      </main>
    </div>
  );
}
