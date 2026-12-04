import { installedVersion } from "@/shared/package-facts";
import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { gettingStartedMarkdown } from "../model/getting-started-markdown";

export function gettingStartedMarkdownResponse() {
  return markdownResponse(
    gettingStartedMarkdown(siteAddress, installedVersion()),
  );
}
