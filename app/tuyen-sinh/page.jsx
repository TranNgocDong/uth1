import Detail from "../ui/Detail";
import { Programs } from "../ui/Lists";
import { Hero } from "../ui/Media";
export default function Page() {
  return (
    <Detail index={1}>
      <section className="p-8 rounded-xl bg-light-primary-container text-light-on-primary grid grid-cols-12 gap-6 items-center">
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-2">
          <span className="font-mono text-mono-md text-accent">
            TUYỂN SINH 2026 · MÃ TRƯỜNG UTH
          </span>
          <h1 className="font-display text-display-md leading-tight">
            Chọn ngành học tại UTH
          </h1>
          <p className="text-body-lg text-light-on-primary/85">
            Tìm hiểu các ngành đại học, chương trình sau đại học và lộ trình
            liên kết quốc tế. Một ngành có thể có nhiều mã xét tuyển tùy chương
            trình và địa điểm học.
          </p>
          <div className="flex flex-wrap gap-4 mt-2 text-label-lg text-accent">
            <a href="https://ut.edu.vn/thong-bao-moi/thong-tin-tuyen-sinh-nam-2026-29511.html">
              Thông tin tuyển sinh 2026 ↗
            </a>
            <a href="https://tuyensinh.ut.edu.vn/thong-bao-diem-chuan-trung-tuyen-dai-hoc-chinh-quy-tai-uth-nam-2026/">
              Mã xét tuyển và điểm chuẩn ↗
            </a>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-2 bg-light-on-tertiary-container/60 p-5 rounded-xl border border-accent/30">
          <span className="font-mono text-mono-md text-accent">
            TRUNG TÂM TƯ VẤN – TUYỂN SINH
          </span>
          <a href="tel:02835128986" className="font-headline text-headline-md">
            028 3512 8986
          </a>
          <a href="mailto:tuyensinh@ut.edu.vn" className="text-body-md">
            tuyensinh@ut.edu.vn
          </a>
          <p className="text-label-sm text-light-on-primary/85">
            Phòng E.002, cổng 3, số 2 Võ Oanh, phường Thạnh Mỹ Tây, TP.HCM.
          </p>
          <button
            className="w-full py-3 rounded-full bg-accent text-light-on-tertiary-container text-label-lg"
            id="open-consult-btn"
          >
            Hỏi về tuyển sinh
          </button>
        </div>
      </section>
      <Programs />
      <Hero />
    </Detail>
  );
}
