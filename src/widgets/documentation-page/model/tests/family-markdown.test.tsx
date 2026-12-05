import { Code } from "@/shared/rich-text";
import type { FamilyContent } from "../family-content";
import { familyMarkdown } from "../family-markdown";

const content: FamilyContent = {
  slug: "switch",
  intro: (
    <>
      <p>A switch turns a setting on or off.</p>
      <p>Its label says what is switched on.</p>
    </>
  ),
  tryIt: <>Switch any of these.</>,
  states: null,
  usage: {
    prose: (
      <p>
        Hold it with <Code>checked</Code>.
      </p>
    ),
    code: '<Switch label="Gift wrap" />',
    label: "Using Switch",
  },
  props: [
    {
      component: "Switch",
      note: (
        <>
          Also takes a <Code>ref</Code>.
        </>
      ),
      props: [
        { name: "label", type: "ReactNode", description: "Required." },
        {
          name: "size",
          type: '"small" | "large"',
          description: (
            <>
              Set by <Code>size</Code>.
            </>
          ),
        },
      ],
    },
  ],
  keyboard: {
    prose: <p>It has two keys.</p>,
    rows: [{ keys: ["Space", "Enter"], does: "Switches it." }],
  },
};

test("writes a family page as Markdown, from the same content as the page", () => {
  const markdown = familyMarkdown(content, "https://example.com");

  expect(markdown.slice(0, markdown.indexOf("## Accessibility"))).toBe(
    [
      "# Switch",
      "",
      "A switch turns a setting on or off.",
      "",
      "Its label says what is switched on.",
      "",
      "Every state is live on the page: https://example.com/docs/switch",
      "",
      "## Use it",
      "",
      "Hold it with `checked`.",
      "",
      "```tsx",
      '<Switch label="Gift wrap" />',
      "```",
      "",
      "## Props",
      "",
      "### Switch",
      "",
      "Also takes a `ref`.",
      "",
      "| Name | Type | What it does |",
      "| --- | --- | --- |",
      "| label | ReactNode | Required. |",
      '| size | "small" \| "large" | Set by `size`. |',
      "",
      "## Keyboard",
      "",
      "It has two keys.",
      "",
      "| Key | What it does |",
      "| --- | --- |",
      "| Space, Enter | Switches it. |",
      "",
      "",
    ].join("\n"),
  );
});

test("leaves out a note or a keyboard table a family does not have", () => {
  const markdown = familyMarkdown(
    {
      ...content,
      props: [{ component: "Switch", props: [] }],
      keyboard: { prose: <p>No keys.</p> },
    },
    "https://example.com",
  );

  expect(markdown).toContain("### Switch\n\n| Name");
  expect(markdown).toContain("## Keyboard\n\nNo keys.\n\n## Accessibility");
});

test("ends with what was tested automatically, by hand, and not yet", () => {
  const markdown = familyMarkdown(content, "https://example.com");
  const section = markdown.slice(markdown.indexOf("## Accessibility"));

  expect(section.slice(0, section.indexOf("### Not yet tested"))).toBe(
    [
      "## Accessibility",
      "",
      "### Tested automatically",
      "",
      "| Criterion | Checked by |",
      "| --- | --- |",
      "| 1.4.3 Contrast (Minimum) | Accessibility scan of every state |",
      "| 2.1.1 Keyboard | Keyboard tests: A switch is named by its label, and Space or Enter switches it at once |",
      "| 4.1.2 Name, Role, Value | Accessibility scan of every state |",
      "",
      "### Checked by hand",
      "",
      "Not yet tested.",
      "",
      "### Screen readers",
      "",
      "Not yet tested.",
      "",
      "",
    ].join(String.fromCharCode(10)),
  );
  expect(section).toContain("### Not yet tested\n\n- 1.1.1 Non-text Content\n");
  expect(section).not.toContain("- 2.1.1 Keyboard");
});
