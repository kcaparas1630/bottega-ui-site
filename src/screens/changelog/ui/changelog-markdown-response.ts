import { markdownResponse } from "@/shared/rich-text";
import { changelogMarkdown } from "../model/changelog-markdown";
import { readReleases } from "@/shared/package-facts";

export function changelogMarkdownResponse() {
  return markdownResponse(changelogMarkdown(readReleases()));
}
