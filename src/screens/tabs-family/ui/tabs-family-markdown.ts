import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { tabsFamily } from "./content";

export function tabsFamilyMarkdown() {
  return markdownResponse(familyMarkdown(tabsFamily, siteAddress));
}
