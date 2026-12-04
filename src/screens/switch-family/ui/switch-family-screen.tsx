import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { switchFamily } from "./content";

export const switchFamilyMetadata = familyMetadata("switch");

export function SwitchFamilyScreen() {
  return <FamilyScreen content={switchFamily} />;
}
