import { readPackageFigures } from "@/shared/package-facts";

export function readReceipts() {
  const figures = readPackageFigures();

  return {
    version: figures.version,
    rows: [
      {
        figure: figures.tests,
        title: "tests, passing",
        detail: `Keyboard, focus and every state: ${String(figures.browserTests)} of them driven in a real browser.`,
      },
      {
        figure: figures.screenshotStates,
        title: "screenshot states, matching",
        detail: "Compared pixel for pixel on every change.",
      },
      {
        figure: figures.accessibilityViolations,
        title: "accessibility violations",
        detail: "axe scans every state of every component, in every test run.",
      },
      {
        figure: figures.components,
        title: `components in ${String(figures.families)} families`,
        detail: `Version ${figures.version}, on npm today.`,
      },
    ],
  };
}
