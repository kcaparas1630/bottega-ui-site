import { pageMetadata } from "..";

const metadata = pageMetadata({
  title: "Make it yours · bottega-ui",
  description: "Change the Theme.",
  path: "/make-it-yours",
});

test("names the page's own address as canonical and as its Open Graph url", () => {
  expect(metadata.alternates?.canonical).toBe("/make-it-yours");
  expect(metadata.openGraph?.url).toBe("/make-it-yours");
});
