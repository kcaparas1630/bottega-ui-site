import { PrototypeSwitcher } from "../prototype/prototype-switcher";
import { VariantLine } from "../prototype/variant-line";
import { VariantLineMap } from "../prototype/variant-line-map";
import { VariantYellowRun } from "../prototype/variant-yellow-run";
import { readReceipts } from "../model/receipts";
import { HomeMotion } from "./home-motion";
import { SwitchHero } from "./switch-hero";

// PROTOTYPE: the story below the hero is switchable with ?variant=A|B|C.
// The hero is untouched.
export function HomeScreen() {
  const receipts = readReceipts();

  return (
    <main id="content" tabIndex={-1}>
      <SwitchHero version={receipts.version} />
      <div data-proto="A">
        <VariantLine />
      </div>
      <div data-proto="B">
        <VariantYellowRun />
      </div>
      <div data-proto="C">
        <VariantLineMap />
      </div>
      <PrototypeSwitcher />
      <HomeMotion />
    </main>
  );
}
