import { DesktopIntro, MobileIntro } from "./ui/Intro";
import Hub from "./ui/Hub";
export default function Home() {
  return (
    <>
      <DesktopIntro />
      <MobileIntro />
      <Hub />
    </>
  );
}
