import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { popoverFamily } from "./content";

export function popoverFamilyMarkdown() {
  return markdownResponse(familyMarkdown(popoverFamily, siteAddress));
}
