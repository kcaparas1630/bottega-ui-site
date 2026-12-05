import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { carouselFamily } from "./content";

export const carouselFamilyMetadata = familyMetadata("carousel");

export function CarouselFamilyScreen() {
  return <FamilyScreen content={carouselFamily} />;
}
