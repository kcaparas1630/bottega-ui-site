import type { Metadata } from "next";

/**
 * The component families in the installed version of bottega-ui, in reading
 * order. The Getting started list, the docs navigation and each family page's
 * title and neighbours all read from here.
 */
export const families = [
  {
    slug: "button",
    name: "Button",
    components: ["Button"],
    detail: "Quiet, primary and destructive, with a loading state.",
  },
  {
    slug: "field",
    name: "Field",
    components: ["Field", "TextInput"],
    detail: "A label, its control, help and an error.",
  },
  {
    slug: "textarea",
    name: "Textarea",
    components: ["Textarea"],
    detail: "An answer over several lines, with a character count.",
  },
  {
    slug: "select",
    name: "Select",
    components: ["Select"],
    detail: "One option from a fixed list.",
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    components: ["Checkbox", "CheckboxGroup"],
    detail: "Including select all and the mixed state.",
  },
  {
    slug: "radio-group",
    name: "Radio group",
    components: ["RadioGroup", "Radio"],
    detail: "One choice, with the arrow keys.",
  },
  {
    slug: "switch",
    name: "Switch",
    components: ["Switch"],
    detail: "A setting that takes effect at once.",
  },
  {
    slug: "stepper",
    name: "Stepper",
    components: ["Stepper"],
    detail: "Progress through the steps of a task.",
  },
  {
    slug: "list",
    name: "List",
    components: ["List", "ListRow"],
    detail: "Rows of information, never cards.",
  },
  {
    slug: "carousel",
    name: "Carousel",
    components: ["Carousel", "CarouselSlide"],
    detail: "Slides that scroll and snap, reachable by keyboard.",
  },
] as const;

export type Family = (typeof families)[number];

export type FamilySlug = Family["slug"];

export function familyHref(slug: FamilySlug) {
  return `/docs/${slug}`;
}

export function familyOf(slug: FamilySlug): Family {
  const family = families.find((each) => each.slug === slug);
  if (!family) {
    throw new Error(`No family is called ${slug}.`);
  }

  return family;
}

/** Every docs page in reading order: Getting started, then each family. */
export const docsPages: readonly { href: string; name: string }[] = [
  { href: "/docs", name: "Getting started" },
  ...families.map((family) => ({
    href: familyHref(family.slug),
    name: family.name,
  })),
];

/** The docs pages either side of this one, for moving on without the sidebar. */
export function pageNeighbours(href: string) {
  const index = docsPages.findIndex((page) => page.href === href);

  return {
    previous: index > 0 ? docsPages[index - 1] : undefined,
    next:
      index >= 0 && index < docsPages.length - 1
        ? docsPages[index + 1]
        : undefined,
  };
}

export function familyMetadata(slug: FamilySlug): Metadata {
  const family = familyOf(slug);

  return {
    title: `${family.name} · bottega-ui`,
    description: `${componentsOf(family)}: every state, live. ${family.detail}`,
  };
}

/** How many components and families the installed version has. */
export const componentCount = families.reduce(
  (count, family) => count + family.components.length,
  0,
);
export const familyCount = families.length;

const list = new Intl.ListFormat("en-GB", { type: "conjunction" });

/** A family's components as a phrase, such as "Checkbox and CheckboxGroup". */
export function componentsOf(family: (typeof families)[number]) {
  return list.format(family.components);
}
