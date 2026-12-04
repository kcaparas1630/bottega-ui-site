import { componentCount, familyCount } from "@/shared/site-map";
import { checkRecorded, installedVersion } from "../_shared/installed-package";

const recorded = {
  version: "0.1.0",
  browserTests: 157,
  hostTests: 9,
  screenshotStates: 111,
} as const;

export function readReceipts() {
  const version = installedVersion();
  checkRecorded(
    version,
    [recorded.version],
    "The receipts",
    "Re-run the package's checks and update app/_home/receipts.ts.",
  );

  return {
    version,
    rows: [
      {
        figure: recorded.browserTests + recorded.hostTests,
        title: "tests, passing",
        detail: `Keyboard, focus and every state: ${String(recorded.browserTests)} of them driven in a real browser.`,
      },
      {
        figure: recorded.screenshotStates,
        title: "screenshot states, matching",
        detail: "Compared pixel for pixel on every change.",
      },
      {
        figure: 0,
        title: "accessibility violations",
        detail: "axe scans every state of every component, in every test run.",
      },
      {
        figure: componentCount,
        title: `components in ${String(familyCount)} families`,
        detail: `Version ${version}, on npm today.`,
      },
    ],
  };
}
