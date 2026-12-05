import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { checkboxFamily } from "./content";

export function checkboxFamilyMarkdown() {
  return markdownResponse(familyMarkdown(checkboxFamily, siteAddress));
}
