import { componentsOf, families, familyHref } from "./families";

export type PageGroup = "site" | "docs" | "components" | "elsewhere";

export type Page = {
  href: string;
  label: string;
  group: PageGroup;
  searchWords: readonly string[];
  detail?: string;
  description?: string;
};

export const packageRepository = "https://github.com/kcaparas1630/bottega-ui";

export const packageOnNpm = "https://www.npmjs.com/package/bottega-ui";

export const siteAddress = "https://bottega-ui-site.vercel.app";

export const sitePages: readonly Page[] = [
  { href: "/", label: "Home", group: "site", searchWords: [] },
  {
    href: "/about",
    label: "About",
    group: "site",
    searchWords: [],
    description:
      "Why bottega-ui exists: a site built with AI in under an hour looked like every other one, and the hard parts were still done by hand.",
  },
  { href: "/docs", label: "Docs", group: "site", searchWords: [] },
  {
    href: "/compositions",
    label: "Compositions",
    group: "site",
    searchWords: [],
  },
  {
    href: "/make-it-yours",
    label: "Make it yours",
    group: "site",
    searchWords: ["tokens", "theme"],
    description:
      "Change the colours, type, corners and motion of bottega-ui, watch every component restyle, and copy the CSS.",
  },
  {
    href: "/changelog",
    label: "Changelog",
    group: "site",
    searchWords: [],
    description:
      "Every release of bottega-ui and what changed in it, newest first.",
  },
  {
    href: "/docs",
    label: "Getting started",
    group: "docs",
    searchWords: ["install"],
    description:
      "Install bottega-ui, add its stylesheet, use a component, and upgrade it.",
  },
  ...families.map((family) => ({
    href: familyHref(family.slug),
    label: family.name,
    group: "components" as const,
    searchWords: family.components,
    ...(family.components.length > 1 && { detail: componentsOf(family) }),
  })),
  {
    href: packageRepository,
    label: "GitHub",
    group: "elsewhere",
    searchWords: ["source"],
  },
  { href: packageOnNpm, label: "npm", group: "elsewhere", searchWords: [] },
];

export function descriptionOf(href: string) {
  return sitePages.find((page) => page.description && page.href === href)
    ?.description;
}
