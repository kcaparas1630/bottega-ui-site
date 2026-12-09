import { robots } from "../robots";
import { sitemap } from "../sitemap";

const entries = sitemap("https://bottega-ui.dev");
const addresses = entries.map((entry) => entry.url);

test("lists every page on the site once, by its full address", () => {
  expect(addresses).toContain("https://bottega-ui.dev");
  expect(addresses).toContain("https://bottega-ui.dev/docs");
  expect(addresses).toContain("https://bottega-ui.dev/docs/button");
  expect(new Set(addresses).size).toBe(addresses.length);
});

test("leaves out pages that live elsewhere", () => {
  expect(
    addresses.every((url) => url.startsWith("https://bottega-ui.dev")),
  ).toBe(true);
});

test("robots.txt points to the sitemap", () => {
  expect(robots("https://bottega-ui.dev").sitemap).toBe(
    "https://bottega-ui.dev/sitemap.xml",
  );
});
