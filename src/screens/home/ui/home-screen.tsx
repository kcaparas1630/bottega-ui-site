import { readReceipts } from "../model/receipts";
import { ClosingSection } from "./closing-section";
import { HomeMotion } from "./home-motion";
import { LiveComponentsSection } from "./live-components-section";
import { ReceiptsSection } from "./receipts-section";
import { SwitchHero } from "./switch-hero";

export function HomeScreen() {
  const receipts = readReceipts();

  return (
    <main id="content" tabIndex={-1}>
      <SwitchHero version={receipts.version} />
      <LiveComponentsSection />
      <ReceiptsSection receipts={receipts} />
      <ClosingSection />
      <HomeMotion />
    </main>
  );
}
