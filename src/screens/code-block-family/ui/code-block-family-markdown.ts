import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { codeBlockFamily } from "./content";

export function codeBlockFamilyMarkdown() {
  return markdownResponse(familyMarkdown(codeBlockFamily, siteAddress));
}
