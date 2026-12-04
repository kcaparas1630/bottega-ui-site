"use client";

import dynamic from "next/dynamic";
import { Specimens } from "@/shared/specimen";

const SelectSpecimenList = dynamic(
  () =>
    import("./select-specimen-list").then((list) => list.SelectSpecimenList),
  { ssr: false },
);

export function SelectStates() {
  return (
    <Specimens>
      <SelectSpecimenList />
    </Specimens>
  );
}
