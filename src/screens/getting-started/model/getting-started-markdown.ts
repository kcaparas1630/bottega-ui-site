import { limits } from "@/shared/package-facts";
import { markdownOf } from "@/shared/rich-text";
import { componentsOf, familyHref, families } from "@/shared/site-map";
import { introduction, type Step, steps } from "./steps";

function stepMarkdown(step: Step, origin: string) {
  return [
    `## ${step.heading}`,
    markdownOf(step.body, origin),
    step.command ? ["```sh", step.command.command, "```"].join("\n") : "",
    step.code ? ["```tsx", step.code.code, "```"].join("\n") : "",
  ];
}

function familyIndexMarkdown(origin: string, version: string) {
  const lines = families.map(
    (family) =>
      `- [${componentsOf(family)}](${origin}${familyHref(family.slug)}.md): ${family.detail}`,
  );

  return [`## What is in version ${version}`, lines.join("\n")];
}

function limitsMarkdown() {
  return [
    "## What it does not do",
    limits.map((limit) => `- ${limit.title}: ${limit.detail}`).join("\n"),
  ];
}

export function gettingStartedMarkdown(origin: string, version: string) {
  const blocks = [
    "# Getting started",
    introduction,
    ...limitsMarkdown(),
    ...steps.flatMap((step) => stepMarkdown(step, origin)),
    ...familyIndexMarkdown(origin, version),
  ];

  return `${blocks.filter((block) => block !== "").join("\n\n")}\n`;
}
