import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { carouselFamily } from "./content";

export function carouselFamilyMarkdown() {
  return markdownResponse(familyMarkdown(carouselFamily, siteAddress));
}
