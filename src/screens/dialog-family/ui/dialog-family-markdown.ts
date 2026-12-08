import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { dialogFamily } from "./content";

export function dialogFamilyMarkdown() {
  return markdownResponse(familyMarkdown(dialogFamily, siteAddress));
}
