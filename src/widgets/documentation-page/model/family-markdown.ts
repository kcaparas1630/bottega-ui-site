import { markdownOf, markdownTable } from "@/shared/rich-text";
import {
  readAccessibilityRecords,
  screenReaderChecksOf,
} from "@/shared/package-facts";
import { familyHref, familyOf } from "@/shared/site-map";
import { accessibilityRows, checkedBy } from "./accessibility-rows";
import type {
  ComponentProperties,
  FamilyContent,
  KeyRow,
} from "./family-content";

function propertiesMarkdown(component: ComponentProperties, origin: string) {
  const table = markdownTable(
    ["Name", "Type", "What it does"],
    component.props.map((property) => [
      property.name,
      property.type,
      markdownOf(property.description, origin),
    ]),
  );
  const note = markdownOf(component.note, origin);

  return [`### ${component.component}`, note, table];
}

function keyboardMarkdown(rows: readonly KeyRow[], origin: string) {
  return markdownTable(
    ["Key", "What it does"],
    rows.map((row) => [row.keys.join(", "), markdownOf(row.does, origin)]),
  );
}

function accessibilityMarkdown(slug: string) {
  const rows = accessibilityRows(readAccessibilityRecords(slug));
  const checks = screenReaderChecksOf(slug);

  return [
    "## Accessibility",
    "### Tested automatically",
    markdownTable(
      ["Criterion", "Checked by"],
      rows.map((row) => [
        `${row.criterion.id} ${row.criterion.name}`,
        checkedBy(row).join("; "),
      ]),
    ),
    "### Checked by hand",
    checks.length === 0
      ? "Not yet tested."
      : markdownTable(
          ["Screen reader", "Browser", "Date", "Version", "Outcome"],
          checks.map((check) => [
            check.screenReader,
            check.browser,
            check.date,
            check.version,
            check.outcome,
          ]),
        ),
  ];
}

export function familyMarkdown(content: FamilyContent, origin: string) {
  const { usage, keyboard } = content;
  const href = familyHref(content.slug);

  const blocks = [
    `# ${familyOf(content.slug).name}`,
    markdownOf(content.intro, origin),
    `Every state is live on the page: ${origin}${href}`,
    "## Use it",
    markdownOf(usage.prose, origin),
    ["```tsx", usage.code, "```"].join("\n"),
    "## Props",
    ...content.props.flatMap((component) =>
      propertiesMarkdown(component, origin),
    ),
    "## Keyboard",
    markdownOf(keyboard.prose, origin),
    keyboard.rows ? keyboardMarkdown(keyboard.rows, origin) : "",
    ...accessibilityMarkdown(content.slug),
  ];

  return `${blocks.filter((block) => block !== "").join("\n\n")}\n`;
}
