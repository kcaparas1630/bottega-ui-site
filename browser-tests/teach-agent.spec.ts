import { expect, test } from "@playwright/test";

for (const path of ["/docs", "/"]) {
  test(`${path}: Teach your agent copies Getting started and points at llms.txt`, async ({
    page,
    context,
    baseURL,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto(path);

    await page
      .getByRole("button", { name: "Teach your agent" })
      .first()
      .click();

    await expect(page.getByText("Copied for your agent").first()).toBeVisible();
    const copied = await page.evaluate(() => navigator.clipboard.readText());

    expect(copied.startsWith("# Getting started")).toBe(true);
    expect(copied.trimEnd().endsWith(`${String(baseURL)}/llms.txt`)).toBe(true);
  });
}

test("when the clipboard is blocked, Teach your agent links to the lesson instead", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const refuse = () => Promise.reject(new Error("Blocked"));

    Object.defineProperty(navigator, "clipboard", {
      value: { write: refuse, writeText: refuse },
    });
  });
  await page.goto("/docs");

  await page.getByRole("button", { name: "Teach your agent" }).click();

  await expect(
    page.getByRole("link", { name: "Open the lesson and copy it" }),
  ).toHaveAttribute("href", "/agent-lesson.md");
});

test("the agent lesson is served as Markdown", async ({ request }) => {
  const response = await request.get("/agent-lesson.md");

  expect(response.headers()["content-type"]).toContain("text/markdown");
  expect(await response.text()).toContain("## Where the rest is");
});
