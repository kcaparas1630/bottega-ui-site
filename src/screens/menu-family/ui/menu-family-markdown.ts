import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { menuFamily } from "./content";

export function menuFamilyMarkdown() {
  return markdownResponse(familyMarkdown(menuFamily, siteAddress));
}
