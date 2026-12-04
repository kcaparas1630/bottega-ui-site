import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { field } from "./content";

export function fieldFamilyMarkdown() {
  return markdownResponse(familyMarkdown(field, siteAddress));
}
