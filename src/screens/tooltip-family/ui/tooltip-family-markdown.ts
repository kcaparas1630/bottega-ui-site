import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { tooltipFamily } from "./content";

export function tooltipFamilyMarkdown() {
  return markdownResponse(familyMarkdown(tooltipFamily, siteAddress));
}
