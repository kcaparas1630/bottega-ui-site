import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { comboboxFamily } from "./content";

export const comboboxFamilyMetadata = familyMetadata("combobox");

export function ComboboxFamilyScreen() {
  return <FamilyScreen content={comboboxFamily} />;
}
