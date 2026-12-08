import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { pagerFamily } from "./content";

export const pagerFamilyMetadata = familyMetadata("pager");

export function PagerFamilyScreen() {
  return <FamilyScreen content={pagerFamily} />;
}
