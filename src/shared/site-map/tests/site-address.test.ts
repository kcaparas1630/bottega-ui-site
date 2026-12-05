import { siteAddressFrom } from "..";

test("uses the address the site is configured with", () => {
  expect(
    siteAddressFrom({
      SITE_ADDRESS: "https://bottega.example",
      VERCEL_PROJECT_PRODUCTION_URL: "bottega-ui-site.vercel.app",
    }),
  ).toBe("https://bottega.example");
});

test("otherwise uses the production domain Vercel reports", () => {
  expect(
    siteAddressFrom({
      VERCEL_PROJECT_PRODUCTION_URL: "bottega-ui-site.vercel.app",
    }),
  ).toBe("https://bottega-ui-site.vercel.app");
});

test("falls back to the local server when nothing is configured", () => {
  expect(siteAddressFrom({})).toBe("http://localhost:3000");
});

test("drops a trailing slash so page paths join cleanly", () => {
  expect(siteAddressFrom({ SITE_ADDRESS: "https://bottega.example/" })).toBe(
    "https://bottega.example",
  );
});
