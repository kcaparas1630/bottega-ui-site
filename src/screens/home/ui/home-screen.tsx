import { readReceipts } from "../model/receipts";
import { ClosingSection } from "./closing-section";
import { HomeMotion } from "./home-motion";
import { ProblemSection } from "./problem-section";
import { PromisesSection } from "./promises-section";
import { ReceiptsSection } from "./receipts-section";
import { ScopeSection } from "./scope-section";
import { SwitchHero } from "./switch-hero";
import { UpgradeSection } from "./upgrade-section";

export function HomeScreen() {
  const receipts = readReceipts();

  return (
    <main id="content" tabIndex={-1}>
      <SwitchHero version={receipts.version} />
      <ProblemSection />
      <PromisesSection />
      <UpgradeSection />
      <ReceiptsSection receipts={receipts} />
      <ScopeSection />
      <ClosingSection />
      <HomeMotion />
    </main>
  );
}
