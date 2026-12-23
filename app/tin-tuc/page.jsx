import { Archive } from "../ui/Archive";
import { datedNotices, posts } from "../posts";
import Detail from "../ui/Detail";
import { Feeds } from "../ui/Feeds";
export const metadata = { title: "Tin tức và thông báo | UTH Hub" };
export default function Page() {
  return (
    <Detail index={3}>
      <Feeds notices={datedNotices} full />
      <Archive
        entries={posts.map(({ title, date, slug, isNotice, category }) => ({
          title,
          date: date || "",
          slug,
          isNotice,
          category,
        }))}
      />
    </Detail>
  );
}
