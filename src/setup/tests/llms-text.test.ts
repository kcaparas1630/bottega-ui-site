import { llmsText } from "../llms-text";

const text = llmsText("https://example.com");

test("names the package, says what it is and where plain text lives", () => {
  expect(
    text.startsWith("# bottega-ui\n\n> React components for Tailwind CSS v4."),
  ).toBe(true);
  expect(text).toContain("add .md to its address");
});

test("lists every documentation page as plain text", () => {
  expect(text).toContain(
    "## Docs\n\n- [Getting started](https://example.com/docs.md): Install bottega-ui",
  );
  expect(text).toContain(
    "- [Carousel and CarouselSlide](https://example.com/docs/carousel.md): Slides that scroll and snap, reachable by keyboard.",
  );
});

test("says what the package does not do yet, from the home page's limits", () => {
  expect(text).toContain(
    "## Limits\n\n- No built-in dark mode: It ships one theme.",
  );
});

test("puts the changelog, the other pages and the source under Optional", () => {
  expect(text).toContain(
    "## Optional\n\n- [Changelog](https://example.com/changelog.md):",
  );
  expect(text).toContain("- [About](https://example.com/about):");
  expect(text).toContain(
    "- [Source and tests](https://github.com/kcaparas1630/bottega-ui)",
  );
});
