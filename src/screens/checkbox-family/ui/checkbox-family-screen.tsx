import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { checkboxFamily } from "./content";

export const checkboxFamilyMetadata = familyMetadata("checkbox");

export function CheckboxFamilyScreen() {
  return <FamilyScreen content={checkboxFamily} />;
}
