import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { switchFamily } from "./content";

export function switchFamilyMarkdown() {
  return markdownResponse(familyMarkdown(switchFamily, siteAddress));
}
