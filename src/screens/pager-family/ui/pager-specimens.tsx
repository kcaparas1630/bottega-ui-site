"use client";

import { Pager } from "bottega-ui";
import Link from "next/link";
import { Specimen, Specimens } from "@/shared/specimen";

const breadcrumbs = {
  title: "Breadcrumbs",
  render: <Link href="/docs/breadcrumbs" />,
};
const accordion = {
  title: "Accordion",
  render: <Link href="/docs/accordion" />,
};
const button = { title: "Button", render: <Link href="/docs/button" /> };
const table = { title: "Table", render: <Link href="/docs/table" /> };

export function PagerStates() {
  return (
    <Specimens>
      <Specimen
        width="wide"
        name="Both links"
        note="From 40rem of its own width, two equal columns under a 2px ink line. Each link is a Panel White panel with the 2px ink edge: the direction and its arrow in grey, then the page's title, large and bold. Next is set against the end edge."
      >
        <Pager
          name="Pager specimen with both links"
          previous={breadcrumbs}
          next={accordion}
        />
      </Specimen>
      <Specimen
        width="wide"
        name="The next link only"
        note="On a first page there is no previous link. Next stays in the end column, and nothing is drawn in its place."
      >
        <Pager name="Pager specimen with the next link only" next={button} />
      </Specimen>
      <Specimen
        width="wide"
        name="The previous link only"
        note="On a last page there is no next link, and Previous keeps its column."
      >
        <Pager
          name="Pager specimen with the previous link only"
          previous={table}
        />
      </Specimen>
      <Specimen
        name="In a narrow space"
        note="Below 40rem of its own width the links stack, Previous above Next, each the full width. It measures the space it is given, so it stacks here on a wide screen too."
      >
        <Pager
          name="Pager specimen in a narrow space"
          previous={breadcrumbs}
          next={accordion}
        />
      </Specimen>
    </Specimens>
  );
}
