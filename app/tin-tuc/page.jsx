import { Archive } from "../ui/Archive";
import { archiveEntries } from "../posts";
import Detail from "../ui/Detail";
import { Feeds } from "../ui/Feeds";

export const metadata = { title: "Tin tức và sự kiện | UTH" };

export default function Page() {
  return (
    <Detail index={3}>
      <Feeds />
      <Archive entries={archiveEntries(false)} />
    </Detail>
  );
}
