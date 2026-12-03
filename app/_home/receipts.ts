import { readFileSync } from "node:fs";
import { join } from "node:path";

const recorded = {
  version: "0.1.0",
  browserTests: 157,
  hostTests: 9,
  screenshotStates: 111,
  components: 15,
  families: 8,
} as const;

export function installedVersion() {
  const manifest: unknown = JSON.parse(
    readFileSync(join(process.cwd(), "node_modules", "bottega-ui", "package.json"), "utf8"),
  );
  if (
    typeof manifest === "object" &&
    manifest !== null &&
    "version" in manifest &&
    typeof manifest.version === "string"
  ) {
    return manifest.version;
  }

  throw new Error("The installed bottega-ui has no version.");
}

export function readReceipts() {
  const version = installedVersion();
  if (version !== recorded.version) {
    throw new Error(
      `The receipts were recorded for bottega-ui ${recorded.version}, but ${version} is installed. Re-run the package's checks and update app/_home/receipts.ts.`,
    );
  }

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
        figure: recorded.components,
        title: `components in ${String(recorded.families)} families`,
        detail: `Version ${version}, on npm today.`,
      },
    ],
  };
}
