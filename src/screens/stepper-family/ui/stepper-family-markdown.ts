import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { familyMarkdown } from "@/widgets/documentation-page";
import { stepper } from "./content";

export function stepperFamilyMarkdown() {
  return markdownResponse(familyMarkdown(stepper, siteAddress));
}
