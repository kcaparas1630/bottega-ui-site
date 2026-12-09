import { gettingStartedMarkdown } from "../getting-started-markdown";

const markdown = gettingStartedMarkdown("https://example.com", "0.1.0");

test("opens with the title and what the package needs", () => {
  expect(
    markdown.startsWith("# Getting started\n\nbottega-ui needs React 19"),
  ).toBe(true);
});

test("writes each step with its command or code", () => {
  expect(markdown).toContain(
    "## Install the package.\n\nIt brings its own fonts, colours and motion with it.\n\n```sh\nnpm install bottega-ui\n```",
  );
  expect(markdown).toContain(
    'with `"use client"`, since they respond to the keyboard and the pointer.\n\n```tsx\n// app/checkout/gift-options.tsx',
  );
});

test("lists every family with its plain-text page", () => {
  expect(markdown).toContain("## What is in version 0.1.0");
  expect(markdown).toContain(
    "- [Button](https://example.com/docs/button.md): Quiet, primary, destructive and link, with a loading state.",
  );
  expect(markdown).toContain(
    "- [Field and TextInput](https://example.com/docs/field.md):",
  );
});

test("names what the package does not do before the first step", () => {
  const limitsAt = markdown.indexOf("## What it does not do");

  expect(limitsAt).toBeGreaterThan(0);
  expect(limitsAt).toBeLessThan(markdown.indexOf("## Install the package."));
  expect(markdown).toContain(
    "- No built-in dark mode: It ships one theme. A dark look is yours to make with tokens.",
  );
});
