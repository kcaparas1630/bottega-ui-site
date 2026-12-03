import { readFileSync } from "node:fs";
import { join } from "node:path";

const recorded = {
  version: "0.1.0",
  tests: 181,
  screenshotStates: 111,
  components: 15,
  families: 8,
} as const;

function installedVersion() {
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
        title: `${String(recorded.tests)} component tests`,
        detail: "From the last full test run: keyboard, focus and every state, most of them in a real browser",
        value: "Passing",
      },
      {
        title: `${String(recorded.screenshotStates)} screenshot states`,
        detail: "Compared pixel for pixel on every change",
        value: "Matching",
      },
      {
        title: "Accessibility scans of every state",
        detail: "axe, on every component, in every test run",
        value: "0 violations",
      },
      {
        title: `${String(recorded.components)} components in ${String(recorded.families)} families`,
        detail: `Version ${version}, published under the MIT licence`,
        value: "On npm",
      },
    ],
  };
}
