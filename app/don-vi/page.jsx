import Detail from "../ui/Detail";
import { Units } from "../ui/Lists";
import { Directory } from "../ui/Media";
export const metadata = { title: "Danh bạ đơn vị | UTH Hub" };
export default function Page() {
  return (
    <Detail index={2}>
      <Units />
      <Directory />
    </Detail>
  );
}
