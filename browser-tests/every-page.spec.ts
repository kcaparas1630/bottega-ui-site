import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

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

for (const path of pages) {
  test(`${path} never claims anything is proven`, async ({ page }) => {
    const response = await page.goto(path);
    const text = await page.locator("body").innerText();

    expect(response?.ok()).toBe(true);
    expect(text.toLowerCase()).not.toContain("proven");
  });
}

test("llms.txt never claims anything is proven", async ({ request }) => {
  const text = await (await request.get("/llms.txt")).text();

  expect(text.toLowerCase()).not.toContain("proven");
});

test("a missing page answers 404 in the house look", async ({ page }) => {
  const response = await page.goto("/no-such-page");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This page is off the line.",
  );
});

const documentationPages = pages.filter((path) => path.startsWith("/docs"));

for (const path of [...documentationPages, "/changelog"]) {
  test(`${path} has a plain-text twin at ${path}.md`, async ({ request }) => {
    const response = await request.get(`${path}.md`);

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/markdown");
    expect(await response.text()).toMatch(/^# \S/);
  });
}

test("llms.txt links every plain-text page", async ({ request }) => {
  const text = await (await request.get("/llms.txt")).text();

  for (const path of [...documentationPages, "/changelog"]) {
    expect(text).toContain(`${path}.md)`);
  }
});
