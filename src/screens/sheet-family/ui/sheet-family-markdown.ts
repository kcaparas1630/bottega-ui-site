import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { sheetFamily } from "./content";

export function sheetFamilyMarkdown() {
  return markdownResponse(familyMarkdown(sheetFamily, siteAddress));
}
