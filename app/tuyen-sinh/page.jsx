import Detail from "../ui/Detail";
import { Programs } from "../ui/Lists";
import { Hero } from "../ui/Media";
export default function Page() {
  return (
    <Detail index={1}>
      <section className="p-8 rounded-xl bg-light-primary-container text-light-on-primary grid grid-cols-12 gap-6 items-center">
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-2">
          <span className="font-mono text-mono-md text-accent">
            TUYỂN SINH ĐẠI HỌC CHÍNH QUY &amp; SAU ĐẠI HỌC · 2026
          </span>
          <h1 className="font-display text-display-md leading-tight">
            Khám phá ngành đào tạo tương lai hạ tầng Việt Nam
          </h1>
          <p className="text-body-lg text-light-on-primary/85">
            Mã trường: GTS · Hơn 40 chuyên ngành đào tạo từ Đường sắt tốc độ
            cao, Hàng hải, Logistics đến Xây dựng, Cơ khí và CNTT.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-2 bg-light-on-tertiary-container/60 p-5 rounded-xl border border-accent/30">
          <span className="font-mono text-mono-md text-accent">
            HOTLINE TƯ VẤN
          </span>
          <a href="tel:02835128986" className="font-headline text-headline-md">
            028 3512 8986
          </a>
          <button
            className="w-full py-3 rounded-full bg-accent text-light-on-tertiary-container text-label-lg"
            id="open-consult-btn"
          >
            Đăng ký tư vấn xét tuyển
          </button>
        </div>
      </section>
      <Programs />
      <Hero />
    </Detail>
  );
}
