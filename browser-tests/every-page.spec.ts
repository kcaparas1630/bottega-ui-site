import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const axeSource = readFileSync(
  require.resolve("axe-core/axe.min.js"),
  "utf8",
);

const pages = [
  "/",
  "/about",
  "/docs",
  "/docs/button",
  "/docs/field",
  "/docs/textarea",
  "/docs/select",
  "/docs/checkbox",
  "/docs/radio-group",
  "/docs/switch",
  "/docs/stepper",
  "/docs/list",
  "/docs/carousel",
  "/compositions",
  "/make-it-yours",
  "/changelog",
];

type AxeResults = { violations: { id: string }[] };

declare global {
  interface Window {
    axe: { run: (context: Document) => Promise<AxeResults> };
  }
}

for (const path of pages) {
  test(`${path} loads with no errors and no accessibility violations`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => {
      errors.push(error.message);
    });

    await page.goto(path, { waitUntil: "networkidle" });
    await page.addScriptTag({ content: axeSource });
    const violations = await page.evaluate(async () => {
      const results = await window.axe.run(document);

      return results.violations.map((violation) => violation.id);
    });
    const scrollsSideways = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );

    expect(errors).toEqual([]);
    expect(violations).toEqual([]);
    expect(scrollsSideways).toBe(false);
  });
}

test("a missing page answers 404 in the house look", async ({ page }) => {
  const response = await page.goto("/no-such-page");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This page is off the line.",
  );
});
