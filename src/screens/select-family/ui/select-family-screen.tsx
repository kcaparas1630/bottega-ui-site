import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { selectFamily } from "./content";

export const selectFamilyMetadata = familyMetadata("select");

export function SelectFamilyScreen() {
  return <FamilyScreen content={selectFamily} />;
}
