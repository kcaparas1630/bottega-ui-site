import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { tabsFamily } from "./content";

export const tabsFamilyMetadata = familyMetadata("tabs");

export function TabsFamilyScreen() {
  return <FamilyScreen content={tabsFamily} />;
}
