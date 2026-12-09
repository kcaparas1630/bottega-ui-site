import { limits } from "@/shared/package-facts";
import {
  componentsOf,
  descriptionOf,
  familyHref,
  families,
  packageOnNpm,
  packageRepository,
} from "@/shared/site-map";

const packageSummary =
  "React components for Tailwind CSS v4. Every component has all of its states designed, its motion built in, and its keyboard and accessibility tested in a real browser. It is installed from npm, so one update brings a fix to every app that uses it.";

function link(label: string, address: string, detail?: string) {
  return detail
    ? `- [${label}](${address}): ${detail}`
    : `- [${label}](${address})`;
}

function documentationLinks(origin: string) {
  return [
    link("Getting started", `${origin}/docs.md`, descriptionOf("/docs")),
    ...families.map((family) =>
      link(
        componentsOf(family),
        `${origin}${familyHref(family.slug)}.md`,
        family.detail,
      ),
    ),
  ];
}

function optionalLinks(origin: string) {
  return [
    link("Changelog", `${origin}/changelog.md`, descriptionOf("/changelog")),
    link("About", `${origin}/about`, descriptionOf("/about")),
    link(
      "Make it yours",
      `${origin}/make-it-yours`,
      descriptionOf("/make-it-yours"),
    ),
    link("Source and tests", packageRepository),
    link("npm", packageOnNpm),
  ];
}

export function llmsText(origin: string) {
  return [
    "# bottega-ui",
    `> ${packageSummary}`,
    "Every documentation page has a plain-text version: add .md to its address.",
    "## Docs",
    documentationLinks(origin).join("\n"),
    "## Limits",
    limits.map((limit) => `- ${limit.title}: ${limit.detail}`).join("\n"),
    "## Optional",
    optionalLinks(origin).join("\n"),
    "",
  ].join("\n\n");
}
