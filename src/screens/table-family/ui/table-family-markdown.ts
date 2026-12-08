import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { tableFamily } from "./content";

export function tableFamilyMarkdown() {
  return markdownResponse(familyMarkdown(tableFamily, siteAddress));
}
