import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { sheetFamily } from "./content";

export const sheetFamilyMetadata = familyMetadata("sheet");

export function SheetFamilyScreen() {
  return <FamilyScreen content={sheetFamily} />;
}
