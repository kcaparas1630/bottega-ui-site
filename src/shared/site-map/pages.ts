import { families, familyHref } from "./families";

export type PageGroup = "site" | "docs" | "components" | "elsewhere";

export type Page = {
  href: string;
  label: string;
  group: PageGroup;
  searchWords: readonly string[];
};

export const packageRepository = "https://github.com/kcaparas1630/bottega-ui";

export const packageOnNpm = "https://www.npmjs.com/package/bottega-ui";

export const sitePages: readonly Page[] = [
  { href: "/", label: "Home", group: "site", searchWords: [] },
  { href: "/about", label: "About", group: "site", searchWords: [] },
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
  },
  { href: "/changelog", label: "Changelog", group: "site", searchWords: [] },
  {
    href: "/docs",
    label: "Getting started",
    group: "docs",
    searchWords: ["install"],
  },
  ...families.map((family) => ({
    href: familyHref(family.slug),
    label: family.name,
    group: "components" as const,
    searchWords: family.components,
  })),
  {
    href: packageRepository,
    label: "GitHub",
    group: "elsewhere",
    searchWords: ["source"],
  },
  { href: packageOnNpm, label: "npm", group: "elsewhere", searchWords: [] },
];
