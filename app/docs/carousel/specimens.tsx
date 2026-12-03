"use client";

import dynamic from "next/dynamic";
import { Specimens } from "../_family/doc-parts";

/* The carousels load on their own, after the page has painted. */
const CarouselStates = dynamic(
  () =>
    import("./carousel-specimens").then((module) => module.CarouselStates),
  { ssr: false },
);

export function CarouselStatesWhenLoaded() {
  return (
    <Specimens>
      <CarouselStates />
    </Specimens>
  );
}
