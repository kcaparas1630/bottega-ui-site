import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { radioGroupFamily } from "./content";

export const radioGroupFamilyMetadata = familyMetadata("radio-group");

export function RadioGroupFamilyScreen() {
  return <FamilyScreen content={radioGroupFamily} />;
}
