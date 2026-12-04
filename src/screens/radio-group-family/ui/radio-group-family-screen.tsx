import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { radioGroup } from "./content";

export const radioGroupFamilyMetadata = familyMetadata("radio-group");

export function RadioGroupFamilyScreen() {
  return <FamilyScreen content={radioGroup} />;
}
