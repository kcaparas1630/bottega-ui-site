import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { radioGroupFamily } from "./content";

export function radioGroupFamilyMarkdown() {
  return markdownResponse(familyMarkdown(radioGroupFamily, siteAddress));
}
