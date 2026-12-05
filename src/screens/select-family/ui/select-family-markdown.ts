import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { selectFamily } from "./content";

export function selectFamilyMarkdown() {
  return markdownResponse(familyMarkdown(selectFamily, siteAddress));
}
