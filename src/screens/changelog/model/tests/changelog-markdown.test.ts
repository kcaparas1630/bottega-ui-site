import { changelogMarkdown } from "../changelog-markdown";

test("writes releases newest first, grouped by family, with each note whole", () => {
  expect(
    changelogMarkdown([
      {
        version: "0.2.0",
        parts: [
          {
            heading: "Patch changes",
            notes: [
              {
                commit: "abc1234",
                family: "everything-else",
                summary: "Tokens move.",
                details: [],
              },
              {
                commit: "def5678",
                family: "button",
                summary: "A button changes.",
                details: ["More about it.", "And more."],
              },
            ],
          },
        ],
      },
    ]),
  ).toBe(
    [
      "# Changelog",
      "",
      "Every release of bottega-ui, newest first, copied unchanged from the package's CHANGELOG.md.",
      "",
      "## 0.2.0",
      "",
      "### Patch changes",
      "",
      "#### Button",
      "",
      "- A button changes.",
      "",
      "  More about it.",
      "",
      "  And more. (def5678)",
      "",
      "#### Everything else",
      "",
      "- Tokens move. (abc1234)",
      "",
    ].join("\n"),
  );
});
