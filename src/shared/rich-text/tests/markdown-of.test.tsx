import Link from "next/link";
import { Code, markdownOf, markdownTable } from "..";

test("writes paragraphs apart, with code in backticks", () => {
  expect(
    markdownOf(
      <>
        <p>
          A button with no <Code>variant</Code> is quiet.
        </p>
        <p>Second.</p>
      </>,
    ),
  ).toBe("A button with no `variant` is quiet.\n\nSecond.");
});

test("writes links with their address, made absolute", () => {
  expect(
    markdownOf(
      <p>
        It goes inside a <Link href="/docs/field">Field</Link>.
      </p>,
      "https://example.com",
    ),
  ).toBe("It goes inside a [Field](https://example.com/docs/field).");
});

test("reads plain strings and inline fragments", () => {
  expect(
    markdownOf(
      <>
        Tab to it, then press <Code>Enter</Code>.
      </>,
    ),
  ).toBe("Tab to it, then press `Enter`.");
  expect(markdownOf("Just text")).toBe("Just text");
  expect(markdownOf(undefined)).toBe("");
});

test("turns quotes written as entities into characters", () => {
  expect(markdownOf(<p>&ldquo;on&rdquo; and it&apos;s</p>)).toBe(
    "“on” and it's",
  );
});

test("writes a table, escaping pipes inside cells", () => {
  expect(
    markdownTable(["Name", "Type"], [["variant", '"quiet" | "primary"']]),
  ).toBe(
    [
      "| Name | Type |",
      "| --- | --- |",
      '| variant | "quiet" \| "primary" |',
    ].join("\n"),
  );
});
