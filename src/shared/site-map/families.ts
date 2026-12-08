import type { Metadata } from "next";
import { pageMetadata } from "./page-metadata";

const familyBySlug = {
  button: {
    name: "Button",
    components: ["Button"],
    detail: "Quiet, primary, destructive and link, with a loading state.",
  },
  field: {
    name: "Field",
    components: ["Field", "TextInput"],
    detail: "A label, its control, help and an error.",
  },
  textarea: {
    name: "Textarea",
    components: ["Textarea"],
    detail: "An answer over several lines, with a character count.",
  },
  select: {
    name: "Select",
    components: ["Select"],
    detail: "One option from a fixed list.",
  },
  combobox: {
    name: "Combobox",
    components: ["Combobox"],
    detail: "One choice from a long list, found by typing.",
  },
  checkbox: {
    name: "Checkbox",
    components: ["Checkbox", "CheckboxGroup"],
    detail: "Including select all and the mixed state.",
  },
  "radio-group": {
    name: "Radio group",
    components: ["RadioGroup", "Radio"],
    detail: "One choice, with the arrow keys.",
  },
  switch: {
    name: "Switch",
    components: ["Switch"],
    detail: "A setting that takes effect at once.",
  },
  stepper: {
    name: "Stepper",
    components: ["Stepper"],
    detail: "Progress through the steps of a task.",
  },
  list: {
    name: "List",
    components: ["List", "ListRow"],
    detail: "Rows of information, never cards.",
  },
  carousel: {
    name: "Carousel",
    components: ["Carousel", "CarouselSlide"],
    detail: "Slides that scroll and snap, reachable by keyboard.",
  },
  dialog: {
    name: "Dialog",
    components: ["Dialog", "Confirm", "DialogClose"],
    detail:
      "A panel in the middle of the screen, and a question before a destructive action.",
  },
  sheet: {
    name: "Sheet",
    components: ["Sheet"],
    detail: "A panel that opens over the page from an edge.",
  },
  popover: {
    name: "Popover",
    components: ["Popover", "PopoverClose"],
    detail: "A panel that opens from any button and holds anything.",
  },
  tooltip: {
    name: "Tooltip",
    components: ["Tooltip"],
    detail: "A question mark that opens a short note.",
  },
  menu: {
    name: "Menu",
    components: ["Menu", "MenuItem", "MenuSeparator", "MenuGroup"],
    detail: "A list of actions that opens from a button.",
  },
  toast: {
    name: "Toast",
    components: ["ToastProvider"],
    detail: "A short message about something that just happened.",
  },
  tabs: {
    name: "Tabs",
    components: ["Tabs"],
    detail: "Panels under a named row of tabs.",
  },
  breadcrumbs: {
    name: "Breadcrumbs",
    components: ["Breadcrumbs", "Breadcrumb"],
    detail: "Where a page sits, as links to the pages above it.",
  },
  pager: {
    name: "Pager",
    components: ["Pager"],
    detail: "The previous and next links at the foot of a page.",
  },
  accordion: {
    name: "Accordion",
    components: ["Accordion", "AccordionItem"],
    detail: "Titles that each open a panel beneath them.",
  },
  table: {
    name: "Table",
    components: ["Table", "TableBody", "TableRow", "TableFooter"],
    detail: "Rows and columns that read as a list when narrow.",
  },
  "code-block": {
    name: "Code block",
    components: ["CodeBlock"],
    detail: "Code with its language, marked lines and a Copy button.",
  },
} as const;

export type FamilySlug = keyof typeof familyBySlug;

export type Family = (typeof familyBySlug)[FamilySlug] & { slug: FamilySlug };

function isFamilySlug(name: string): name is FamilySlug {
  return name in familyBySlug;
}

export const families: readonly Family[] = Object.keys(familyBySlug)
  .filter(isFamilySlug)
  .map((slug) => ({ ...familyBySlug[slug], slug }));

export function familyOf(slug: FamilySlug): Family {
  return { ...familyBySlug[slug], slug };
}

export function familyHref(slug: FamilySlug) {
  return `/docs/${slug}`;
}

const andList = new Intl.ListFormat("en-GB", { type: "conjunction" });

export function componentsOf(family: Family) {
  return andList.format(family.components);
}

export function familyMetadata(slug: FamilySlug): Metadata {
  const family = familyOf(slug);

  return pageMetadata({
    title: `${family.name} · bottega-ui`,
    description: `${componentsOf(family)}: every state, live. ${family.detail}`,
    path: familyHref(slug),
    hasSocialCard: true,
  });
}

export const componentCount = families.reduce(
  (count, family) => count + family.components.length,
  0,
);

export const familyCount = families.length;
