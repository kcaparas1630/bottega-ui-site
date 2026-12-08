import { PrototypeSwitcher } from "../prototype/prototype-switcher";
import { RoundTwoClose } from "../prototype/round-two-parts";
import { VariantGiants } from "../prototype/variant-giants";
import { VariantObjects } from "../prototype/variant-objects";
import { VariantPosters } from "../prototype/variant-posters";
import { VariantStage } from "../prototype/variant-stage";
import { readReceipts } from "../model/receipts";
import { HomeMotion } from "./home-motion";
import { SwitchHero } from "./switch-hero";

// PROTOTYPE: the story below the hero is switchable with ?variant=D|E|F|G.
// The hero is untouched. Round 1's A, B and C are in this branch's history.
export function HomeScreen() {
  const receipts = readReceipts();

  return (
    <main id="content" tabIndex={-1}>
      <SwitchHero version={receipts.version} />
      <div data-proto="D">
        <VariantObjects />
      </div>
      <div data-proto="E">
        <VariantPosters />
      </div>
      <div data-proto="F">
        <VariantGiants />
      </div>
      <div data-proto="G">
        <VariantStage />
        <RoundTwoClose ground="yellow" />
      </div>
      <PrototypeSwitcher />
      <HomeMotion />
    </main>
  );
}
