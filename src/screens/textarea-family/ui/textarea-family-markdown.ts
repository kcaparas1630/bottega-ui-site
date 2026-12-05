import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { textareaFamily } from "./content";

export function textareaFamilyMarkdown() {
  return markdownResponse(familyMarkdown(textareaFamily, siteAddress));
}
