import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { tooltipFamily } from "./content";

export const tooltipFamilyMetadata = familyMetadata("tooltip");

export function TooltipFamilyScreen() {
  return <FamilyScreen content={tooltipFamily} />;
}
