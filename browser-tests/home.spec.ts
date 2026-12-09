import { expect, test } from "@playwright/test";

test("the first paint holds the house commission with its ticket", async ({
  request,
}) => {
  const html = await (await request.get("/")).text();

  expect(html).toContain('data-commission="house"');
  expect(html).toContain("Line 4");
  expect(html).toContain("A ticket desk");
});

test("the client choice is one radio group, and the keyboard changes the commission", async ({
  page,
}) => {
  await page.goto("/");

  const house = page.getByRole("radio", { name: "The house" });
  const radio = page.getByRole("radio", { name: "Low Tide FM" });
  const bench = page.locator("[data-commission]");

  await expect(house).toBeChecked();
  await house.focus();
  await page.keyboard.press("ArrowDown");

  await expect(radio).toBeChecked();
  await expect(bench).toHaveAttribute("data-commission", "radio");
  await expect(page.locator(".job-ticket")).toContainText("JetBrains Mono");
  await expect(page.locator(".job-line").first()).toContainText("Low Tide FM");
  await expect(
    page.getByRole("tab", { name: "Queue", exact: true }),
  ).toBeVisible();
});

test("only the commission on the bench can be reached", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("button", { name: "Reserve the table" }),
  ).toHaveCount(0);
  await page.locator("label", { hasText: "Maison Verte" }).click();
  await expect(
    page.getByRole("button", { name: "Reserve the table" }),
  ).toBeVisible();
});

test("the bench keeps its height whichever commission is on it", async ({
  page,
}) => {
  await page.goto("/");

  const piece = page.locator(".bench-piece");
  const heights = [];

  for (const client of ["The house", "Low Tide FM", "Maison Verte", "Bloom"]) {
    await page.locator("label", { hasText: client }).click();
    heights.push(
      await piece.evaluate((element: HTMLElement) => element.offsetHeight),
    );
  }

  expect(new Set(heights).size).toBe(1);
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the commissions do not play by themselves", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(3200);

    await expect(page.locator("[data-commission]")).toHaveAttribute(
      "data-commission",
      "house",
    );
    await expect(
      page.getByRole("button", { name: "Play the four commissions" }),
    ).toBeVisible();
  });
});

test("the commissions play once by themselves, and a click stops them", async ({
  page,
}) => {
  await page.goto("/");

  const bench = page.locator("[data-commission]");

  await expect(bench).toHaveAttribute("data-commission", "radio", {
    timeout: 4000,
  });
  await page
    .getByRole("button", { name: "Pause the four commissions" })
    .click();
  await expect(
    page.getByRole("button", { name: "Play the four commissions" }),
  ).toBeVisible();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(5600);
  await expect(bench).toHaveAttribute("data-commission", "radio");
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
  [1280, 720],
  [1440, 900],
]) {
  test.describe(`at ${String(width)}×${String(height)}`, () => {
    test.use({ viewport: { width, height }, javaScriptEnabled: false });

    test("the first screen shows the ticket's client choices", async ({
      page,
    }) => {
      await page.goto("/");

      const bloom = await page
        .getByRole("radio", { name: "Bloom" })
        .locator("..")
        .boundingBox();

      expect((bloom?.y ?? height) + (bloom?.height ?? 0)).toBeLessThanOrEqual(
        height,
      );
    });
  });
}

for (const [width, height] of [
  [1280, 720],
  [1440, 900],
]) {
  test.describe(`at ${String(width)}×${String(height)}, the piece`, () => {
    test.use({ viewport: { width, height }, reducedMotion: "reduce" });

    test("is not cut off by the bottom of the first screen", async ({
      page,
    }) => {
      await page.goto("/");

      const piece = await page.locator(".bench-piece").boundingBox();

      expect((piece?.y ?? 0) + (piece?.height ?? height)).toBeLessThanOrEqual(
        height,
      );
    });
  });
}

for (const [width, height, most] of [
  [390, 844, Math.ceil(844 * 7.6)],
  [1366, 850, Math.ceil(850 * 4.8)],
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
