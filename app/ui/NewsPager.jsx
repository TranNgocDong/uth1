import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pager({ page, set, count, label }) {
  return (
    <div
      className="news-pager flex gap-2 items-center"
      role="group"
      aria-label={label}
    >
      <button
        className="circle"
        disabled={!page}
        aria-label={label + " trang trước"}
        onClick={() => set(page - 1)}
      >
        <ChevronLeft size={17} />
      </button>
      <span aria-live="polite">
        {page + 1} / {count}
      </span>
      <button
        className="circle"
        disabled={page === count - 1}
        aria-label={label + " trang sau"}
        onClick={() => set(page + 1)}
      >
        <ChevronRight size={17} />
      </button>
    </div>
  );
}
