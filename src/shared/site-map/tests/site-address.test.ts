import { siteAddressFrom } from "..";

test("uses the address the site is configured with", () => {
  expect(
    siteAddressFrom({ SITE_ADDRESS: "https://bottega.example", VERCEL: "1" }),
  ).toBe("https://bottega.example");
});

test("on Vercel, production and previews alike name the site's domain", () => {
  expect(siteAddressFrom({ VERCEL: "1", VERCEL_ENV: "production" })).toBe(
    "https://bottega-ui.dev",
  );
  expect(siteAddressFrom({ VERCEL: "1", VERCEL_ENV: "preview" })).toBe(
    "https://bottega-ui.dev",
  );
});

test("falls back to the local server when nothing is configured", () => {
  expect(siteAddressFrom({})).toBe("http://localhost:3000");
});

test("drops a trailing slash so page paths join cleanly", () => {
  expect(siteAddressFrom({ SITE_ADDRESS: "https://bottega.example/" })).toBe(
    "https://bottega.example",
  );
});
