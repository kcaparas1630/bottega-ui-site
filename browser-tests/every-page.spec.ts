import { readFileSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";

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
  "/docs/dialog",
  "/docs/sheet",
  "/docs/popover",
  "/docs/tooltip",
  "/docs/menu",
  "/docs/toast",
  "/docs/tabs",
  "/docs/breadcrumbs",
  "/docs/pager",
  "/docs/accordion",
  "/docs/table",
  "/docs/code-block",
  "/docs/combobox",
  "/compositions",
  "/make-it-yours",
  "/changelog",
];

const familyPages = pages.filter((path) => path.startsWith("/docs/"));

function headContent(page: Page, selector: string) {
  return page.locator(`head ${selector}`).getAttribute("content");
}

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
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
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

for (const path of pages) {
  test(`${path} describes itself to link previews`, async ({
    page,
    baseURL,
  }) => {
    await page.goto(path);

    const title = await headContent(page, 'meta[property="og:title"]');
    const address = new URL(
      (await headContent(page, 'meta[property="og:url"]')) ?? "",
    );

    expect(title).toBeTruthy();
    expect(
      await headContent(page, 'meta[property="og:description"]'),
    ).toBeTruthy();
    expect(await headContent(page, 'meta[property="og:site_name"]')).toBe(
      "bottega-ui",
    );
    expect(address.origin).toBe(new URL(baseURL ?? "").origin);
    expect(address.pathname).toBe(path);
    expect(await headContent(page, 'meta[name="twitter:title"]')).toBe(title);
  });
}

for (const path of ["/", ...familyPages]) {
  test(`${path} shows its social card in link previews`, async ({
    page,
    request,
  }) => {
    await page.goto(path);

    const image = await request.get(
      (await headContent(page, 'meta[property="og:image"]')) ?? "",
    );

    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toBe("image/png");
    expect(await headContent(page, 'meta[property="og:image:width"]')).toBe(
      "1200",
    );
    expect(await headContent(page, 'meta[property="og:image:height"]')).toBe(
      "630",
    );
    expect(
      await headContent(page, 'meta[property="og:image:alt"]'),
    ).toBeTruthy();
    expect(await headContent(page, 'meta[name="twitter:card"]')).toBe(
      "summary_large_image",
    );
  });
}

for (const path of familyPages) {
  test(`${path} shows what was tested automatically and by hand`, async ({
    page,
    request,
  }) => {
    await page.goto(path);

    const section = page.getByRole("region", { name: "Accessibility" });

    await expect(
      section.getByRole("heading", { name: "Tested automatically" }),
    ).toBeVisible();
    await expect(
      section.getByRole("heading", { name: "Checked by hand" }),
    ).toBeVisible();
    await expect(
      section.getByRole("heading", { name: "Screen readers" }),
    ).toBeVisible();
    await expect(
      section.getByRole("heading", { name: "Not yet tested" }),
    ).toBeVisible();
    await expect(section.getByRole("table").first()).toContainText(
      "Accessibility scan of every state",
    );
    expect(await (await request.get(`${path}.md`)).text()).toContain(
      "## Accessibility",
    );
  });
}

test("a family built without Base UI says it needs a screen-reader pass", async ({
  page,
}) => {
  await page.goto("/docs/stepper");

  await expect(
    page
      .getByRole("region", { name: "Accessibility" })
      .getByText("so it needs a screen-reader pass"),
  ).toBeVisible();
});

test("a missing page answers 404 in the house look", async ({ page }) => {
  const response = await page.goto("/no-such-page");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This page is off the line.",
  );
  await expect(page.locator('head meta[property="og:url"]')).toHaveCount(0);
  await expect(page.locator('head meta[property="og:image"]')).toHaveCount(0);
  await expect(page.locator('head meta[property="og:title"]')).toHaveAttribute(
    "content",
    "Page not found · bottega-ui",
  );
  await expect(page.locator('head meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary",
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
