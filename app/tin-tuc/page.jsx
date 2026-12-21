import Detail from "../ui/Detail";
import { Feeds } from "../ui/Feeds";
export default function Page() {
  return (
    <Detail index={3}>
      <Feeds full />
    </Detail>
  );
}
