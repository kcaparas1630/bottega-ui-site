import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { pagerFamily } from "./content";

export function pagerFamilyMarkdown() {
  return markdownResponse(familyMarkdown(pagerFamily, siteAddress));
}
