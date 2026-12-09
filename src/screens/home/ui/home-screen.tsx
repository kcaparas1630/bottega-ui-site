import { ObjectsMotion } from "../prototype/objects-motion";
import { PrototypeSwitcher } from "../prototype/prototype-switcher";
import { RoundTwoClose } from "../prototype/round-two-parts";
import { ShowcaseHero } from "../prototype/showcase-hero";
import { workshopFonts } from "../prototype/workshop-fonts";
import { VariantShowcase } from "../prototype/variant-showcase";
import { VariantStage } from "../prototype/variant-stage";
import { readPackageFigures } from "@/shared/package-facts";
import { readReceipts } from "../model/receipts";
import { HomeMotion } from "./home-motion";
import { SwitchHero } from "./switch-hero";

// PROTOTYPE: switchable with ?variant=H|G. H reopens the hero (round 3);
// G keeps the old hero with round 2's pinned stage. Earlier variants are
// in this branch's history.
export function HomeScreen() {
  const receipts = readReceipts();
  const figures = readPackageFigures();

  return (
    <main id="content" tabIndex={-1}>
      <div data-proto="H" className={workshopFonts}>
        <ShowcaseHero version={receipts.version} tests={figures.browserTests} />
        <VariantShowcase />
      </div>
      <div data-proto="G">
        <SwitchHero version={receipts.version} />
        <VariantStage />
        <RoundTwoClose ground="yellow" />
      </div>
      <PrototypeSwitcher />
      <ObjectsMotion />
      <HomeMotion />
    </main>
  );
}
