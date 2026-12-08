import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { menuFamily } from "./content";

export const menuFamilyMetadata = familyMetadata("menu");

export function MenuFamilyScreen() {
  return <FamilyScreen content={menuFamily} />;
}
