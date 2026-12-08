"use client";

import dynamic from "next/dynamic";
import { Specimens } from "@/shared/specimen";

const ComboboxSpecimenList = dynamic(
  () =>
    import("./combobox-specimen-list").then(
      (list) => list.ComboboxSpecimenList,
    ),
  { ssr: false },
);

export function ComboboxStates() {
  return (
    <Specimens>
      <ComboboxSpecimenList />
    </Specimens>
  );
}
