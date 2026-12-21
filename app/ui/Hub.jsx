import { Services } from "./Services";
import { Feeds } from "./Feeds";
import { HubHeader, MobileHeader, Contacts } from "./HubChrome";
import { QuickLinks, CompactFooter } from "./Compact";
import { Overview } from "./Overview";
export default function Hub({ direct = false }) {
  return (
    <div
      id="uth-hub"
      className={
        "paper min-h-svh border-t-4 border-accent " + (direct ? "direct" : "")
      }
    >
      <HubHeader />
      <MobileHeader />
      {!direct && <QuickLinks />}
      <main className="max-w-7xl mx-auto flex flex-col hub-body">
        <div className={direct ? "" : "desktop-only"}>
          <Services />
        </div>
        <Feeds full={false} />
        <div className={direct ? "" : "desktop-only"}>
          <Overview />
        </div>
      </main>
      {!direct && <CompactFooter />}
      <div className={direct ? "" : "desktop-only"}>
        <Contacts />
      </div>
    </div>
  );
}
