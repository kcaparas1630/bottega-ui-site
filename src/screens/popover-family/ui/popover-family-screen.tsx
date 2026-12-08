import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { popoverFamily } from "./content";

export const popoverFamilyMetadata = familyMetadata("popover");

export function PopoverFamilyScreen() {
  return <FamilyScreen content={popoverFamily} />;
}
