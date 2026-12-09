import { gettingStartedMarkdown } from "./getting-started-markdown";

export function agentLesson(origin: string, version: string) {
  return [
    gettingStartedMarkdown(origin, version).trimEnd(),
    "## Where the rest is",
    "Every page of these docs has a plain-text version. Read this index to find the page for the component you need, then read that page before you use it:",
    `${origin}/llms.txt`,
    "",
  ].join("\n\n");
}
