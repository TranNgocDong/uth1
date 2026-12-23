import "@fontsource/chakra-petch/700.css";
import "./detail.css";
import Link from "next/link";
import { pages } from "../records";
import { HubHeader, MobileHeader, Contacts } from "./HubChrome";
export default function Detail({ index, children, section }) {
  return (
    <div id="uth-hub" className="paper detail min-h-svh flex flex-col">
      <HubHeader />
      <MobileHeader />
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 flex flex-col gap-12">
        <nav className="crumbs" aria-label="Vị trí trang">
          <Link href="/hub">Cổng thông tin</Link>
          <span aria-hidden="true">/</span>
          {section && index ? (
            <>
              <Link href={pages[index][1]}>{pages[index][0]}</Link>
              <span aria-hidden="true">/</span>
            </>
          ) : null}
          <span aria-current="page">{section || pages[index][0]}</span>
        </nav>
        {children}
      </main>
      <Contacts />
    </div>
  );
}
