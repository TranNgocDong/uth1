import { datedNotices } from "../posts";
import { Services } from "./Services";
import { Feeds } from "./Feeds";
import { HubHeader, MobileHeader, Contacts } from "./HubChrome";
import { Overview } from "./Overview";
export default function Hub() {
  return (
    <div id="uth-hub" className="paper min-h-svh">
      <HubHeader />
      <MobileHeader />
      <main className="max-w-7xl mx-auto flex flex-col hub-body">
        <Services />
        <Feeds notices={datedNotices} full={false} />
        <Overview />
      </main>
      <Contacts />
    </div>
  );
}
