import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { breadcrumbsFamily } from "./content";

export function breadcrumbsFamilyMarkdown() {
  return markdownResponse(familyMarkdown(breadcrumbsFamily, siteAddress));
}
