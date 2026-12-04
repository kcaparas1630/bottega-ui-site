import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { button } from "./content";

export function buttonFamilyMarkdown() {
  return markdownResponse(familyMarkdown(button, siteAddress));
}
