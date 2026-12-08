import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { tableFamily } from "./content";

export const tableFamilyMetadata = familyMetadata("table");

export function TableFamilyScreen() {
  return <FamilyScreen content={tableFamily} />;
}
