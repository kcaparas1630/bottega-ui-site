import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { accordionFamily } from "./content";

export function accordionFamilyMarkdown() {
  return markdownResponse(familyMarkdown(accordionFamily, siteAddress));
}
