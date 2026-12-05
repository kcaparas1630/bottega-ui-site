import { markdownOf, markdownTable } from "@/shared/rich-text";
import { handChecksOf, readAccessibilityRecords } from "@/shared/package-facts";
import { familyHref, familyOf, type FamilySlug } from "@/shared/site-map";
import {
  accessibilityLabels as labels,
  accessibilityRows,
  checkedBy,
  untestedCriteria,
} from "./accessibility-rows";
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

function accessibilityMarkdown(slug: FamilySlug) {
  const rows = accessibilityRows(readAccessibilityRecords(slug));
  const hand = handChecksOf(slug);
  const untested = untestedCriteria(
    rows,
    hand.criteria.map((check) => check.criterion),
  );

  return [
    "## Accessibility",
    `### ${labels.automatic}`,
    markdownTable(
      ["Criterion", "Checked by"],
      rows.map((row) => [
        `${row.criterion.id} ${row.criterion.name}`,
        checkedBy(row).join("; "),
      ]),
    ),
    `### ${labels.byHand}`,
    hand.criteria.length === 0
      ? labels.none
      : markdownTable(
          [...labels.handColumns],
          hand.criteria.map((check) => [
            check.criterion,
            check.date,
            check.version,
            check.outcome,
          ]),
        ),
    `### ${labels.screenReaders}`,
    hand.needsScreenReaderPass ? labels.needsScreenReaderPass : "",
    hand.screenReaders.length === 0
      ? labels.none
      : markdownTable(
          [...labels.screenReaderColumns],
          hand.screenReaders.map((check) => [
            check.screenReader,
            check.browser,
            check.date,
            check.version,
            check.outcome,
          ]),
        ),
    `### ${labels.untested}`,
    untested
      .map((criterion) => `- ${criterion.id} ${criterion.name}`)
      .join("\n"),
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
