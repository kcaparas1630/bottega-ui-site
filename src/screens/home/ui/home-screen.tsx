import { readPackageFigures } from "@/shared/package-facts";
import { Bench } from "./bench";
import { CollectionDesk } from "./collection-desk";
import { workshopFonts } from "./fonts";
import { HomeMotion } from "./home-motion";
import { StationsSection } from "./stations-section";
import "./workshop.css";

export function HomeScreen() {
  const figures = readPackageFigures();

  return (
    <main id="content" tabIndex={-1} className={`workshop ${workshopFonts}`}>
      <Bench version={figures.version} tests={figures.browserTests} />
      <StationsSection />
      <CollectionDesk />
      <HomeMotion />
    </main>
  );
}
