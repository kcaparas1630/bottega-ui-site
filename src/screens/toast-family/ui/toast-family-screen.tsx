import { familyMetadata } from "@/shared/site-map";
import { FamilyScreen } from "@/widgets/documentation-page";
import { toastFamily } from "./content";

export const toastFamilyMetadata = familyMetadata("toast");

export function ToastFamilyScreen() {
  return <FamilyScreen content={toastFamily} />;
}
