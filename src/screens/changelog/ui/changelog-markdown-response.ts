import { markdownResponse } from "@/shared/rich-text";
import { changelogMarkdown } from "../model/changelog-markdown";
import { readReleases } from "../model/read-releases";

export function changelogMarkdownResponse() {
  return markdownResponse(changelogMarkdown(readReleases()));
}
