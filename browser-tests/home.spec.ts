import { expect, test } from "@playwright/test";

test("the home page's first paint holds the designed checkout", async ({
  request,
}) => {
  const html = await (await request.get("/")).text();

  expect(html).toContain("This checkout, with bottega-ui");
  expect(html).not.toContain("This checkout, with a default kit");
});

test("the hero starts on Designed, and the keyboard flips it to Default and back", async ({
  page,
}) => {
  await page.goto("/");

  const lookSwitch = page.getByRole("switch", {
    name: "Show the checkout designed with bottega-ui",
  });
  const heroWindow = page.locator("[data-hero-window]");

  await expect(lookSwitch).toBeChecked();
  await expect(heroWindow).toContainText("This checkout, with bottega-ui");

  await lookSwitch.focus();
  await page.keyboard.press("Space");

  await expect(lookSwitch).not.toBeChecked();
  await expect(heroWindow).toContainText("This checkout, with a default kit");
  await expect(
    page.locator('[data-look="default"]').getByRole("button").first(),
  ).toBeVisible();

  await page.keyboard.press("Space");

  await expect(lookSwitch).toBeChecked();
  await expect(heroWindow).toContainText("This checkout, with bottega-ui");
});

test("the hero does not shift while the page loads and hydrates", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const shift = await page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        let total = 0;

        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if ("value" in entry && typeof entry.value === "number") {
              total += entry.value;
            }
          }
        }).observe({ type: "layout-shift", buffered: true });

        window.setTimeout(() => {
          resolve(total);
        }, 500);
      }),
  );

  expect(shift).toBeLessThan(0.01);
});

for (const [width, height] of [
  [390, 844],
  [1366, 850],
]) {
  test.describe(`at ${String(width)}×${String(height)} with no JavaScript`, () => {
    test.use({ viewport: { width, height }, javaScriptEnabled: false });

    test("the first screen shows the designed checkout", async ({ page }) => {
      await page.goto("/");

      const designed = page.locator('[data-look="designed"]');

      await expect(designed).toBeVisible();
      await expect(
        designed.getByRole("button", { name: "Continue to payment" }),
      ).toBeVisible();
    });
  });
}

test("no generic-kit form appears outside the hero window", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const defaultLooks = page.locator('[data-look="default"]');

  await expect(defaultLooks).toHaveCount(
    await page.locator('[data-hero-window] [data-look="default"]').count(),
  );

  const arialOutsideHero = await page.evaluate(() => {
    const heroWindow = document.querySelector("[data-hero-window]");

    return [...document.querySelectorAll("main *")].filter(
      (element) =>
        !heroWindow?.contains(element) &&
        getComputedStyle(element).fontFamily.toLowerCase().includes("arial"),
    ).length;
  });

  expect(arialOutsideHero).toBe(0);
});

for (const [width, height, most] of [
  [390, 844, Math.ceil(844 * 4.15)],
  [1366, 850, Math.ceil(850 * 3.12)],
]) {
  test.describe(`at ${String(width)}×${String(height)}, at rest`, () => {
    test.use({ viewport: { width, height }, reducedMotion: "reduce" });

    test(`the home page is at most ${String(most)}px tall`, async ({
      page,
    }) => {
      await page.goto("/", { waitUntil: "networkidle" });

      expect(
        await page.evaluate(() => document.documentElement.scrollHeight),
      ).toBeLessThanOrEqual(most);
    });
  });
}
