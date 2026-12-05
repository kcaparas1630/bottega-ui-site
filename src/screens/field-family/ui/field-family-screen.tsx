import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { fieldFamily } from "./content";

export const fieldFamilyMetadata = familyMetadata("field");

export function FieldFamilyScreen() {
  return <FamilyScreen content={fieldFamily} />;
}
