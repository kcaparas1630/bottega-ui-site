import type { ReactNode } from "react";
import type { FamilySlug } from "@/shared/site-map";

export type ComponentProperty = {
  name: string;
  type: string;
  description: ReactNode;
};

export type ComponentProperties = {
  component: string;
  note?: ReactNode;
  props: readonly ComponentProperty[];
};

export type KeyRow = {
  keys: readonly string[];
  does: ReactNode;
};

export type FamilyContent = {
  slug: FamilySlug;
  intro: ReactNode;
  tryIt: ReactNode;
  states: ReactNode;
  usage: { prose: ReactNode; code: string; label: string };
  props: readonly ComponentProperties[];
  keyboard: { prose?: ReactNode; rows?: readonly KeyRow[] };
};
