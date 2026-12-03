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
    components: ["Field", "TextInput", "Textarea", "Select"],
    detail: "Labelled controls with help and errors.",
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

/** The families either side of this one, for moving on without the menu. */
export function neighboursOf(slug: FamilySlug) {
  const index = families.findIndex((each) => each.slug === slug);

  return {
    previous: index > 0 ? families[index - 1] : undefined,
    next: index < families.length - 1 ? families[index + 1] : undefined,
  };
}

export function familyMetadata(slug: FamilySlug): Metadata {
  const family = familyOf(slug);

  return {
    title: `${family.name} · bottega-ui`,
    description: `${family.components}: every state, live. ${family.detail}`,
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
