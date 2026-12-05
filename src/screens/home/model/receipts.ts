import { readPackageFigures } from "@/shared/package-facts";

export function readReceipts() {
  const figures = readPackageFigures();

  return {
    version: figures.version,
    rows: [
      {
        figure: figures.tests,
        title: "tests passing",
        detail: `${String(figures.browserTests)} of them in a real browser.`,
      },
      {
        figure: figures.screenshotStates,
        title: "states matched by screenshot",
        detail: "Compared pixel for pixel on every change.",
      },
      {
        figure: figures.accessibilityViolations,
        title: "violations found by axe",
        detail: "It scans every state on every test run.",
      },
      {
        figure: figures.components,
        title: `components in ${String(figures.families)} families`,
        detail: `Version ${figures.version}, on npm today.`,
      },
    ],
  };
}
