import { markdownOf, markdownTable } from "@/shared/rich-text";
import { familyHref, familyOf } from "@/shared/site-map";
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
  ];

  return `${blocks.filter((block) => block !== "").join("\n\n")}\n`;
}
