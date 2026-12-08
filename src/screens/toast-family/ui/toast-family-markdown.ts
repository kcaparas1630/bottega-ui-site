import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { toastFamily } from "./content";

export function toastFamilyMarkdown() {
  return markdownResponse(familyMarkdown(toastFamily, siteAddress));
}
