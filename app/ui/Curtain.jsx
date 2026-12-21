export function Curtain() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-light-primary-container text-light-on-primary flex flex-col items-center justify-center gap-gutter-md"
      hidden
      id="hub-transition-curtain"
    >
      <div
        className="w-20 h-20 rounded-2xl bg-accent text-light-on-tertiary-container flex items-center justify-center shadow-2xl"
        id="curtain-crest"
      >
        <svg className="w-12 h-12" fill="none" viewBox="0 0 36 36">
          <path
            d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
            stroke="currentColor"
            strokeWidth="2.4"
          ></path>
          <path
            d="M11 13H25M18 13V25M13 21C15.5 23.5 20.5 23.5 23 21"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.4"
          ></path>
        </svg>
      </div>
      <div className="flex flex-col items-center gap-gutter-xs text-center px-6">
        <span
          className="font-mono text-mono-md text-accent tracking-widest uppercase"
          id="curtain-kicker"
        >
          UTH · TWO EXPERIENCES
        </span>
        <p
          className="font-headline text-headline-lg text-light-on-primary"
          id="curtain-title"
        >
          Đang mở không gian UTH Hub
        </p>
      </div>
      <div
        className="w-48 h-1 rounded-full bg-accent/40 overflow-hidden"
        id="curtain-line"
      >
        <div className="w-full h-1 bg-accent"></div>
      </div>
    </div>
  );
}
