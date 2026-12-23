import Detail from "../ui/Detail";
import { Archive } from "../ui/Archive";
import { archiveEntries } from "../posts";

export const metadata = { title: "Thông báo | UTH" };

export default function Page() {
  return (
    <Detail index={6}>
      <Archive notices entries={archiveEntries(true)} />
    </Detail>
  );
}
