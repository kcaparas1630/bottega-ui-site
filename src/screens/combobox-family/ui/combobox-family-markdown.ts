import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { comboboxFamily } from "./content";

export function comboboxFamilyMarkdown() {
  return markdownResponse(familyMarkdown(comboboxFamily, siteAddress));
}
