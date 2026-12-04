import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { list } from "./content";

export function listFamilyMarkdown() {
  return markdownResponse(familyMarkdown(list, siteAddress));
}
