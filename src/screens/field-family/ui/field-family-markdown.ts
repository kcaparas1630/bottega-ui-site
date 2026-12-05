import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { fieldFamily } from "./content";

export function fieldFamilyMarkdown() {
  return markdownResponse(familyMarkdown(fieldFamily, siteAddress));
}
