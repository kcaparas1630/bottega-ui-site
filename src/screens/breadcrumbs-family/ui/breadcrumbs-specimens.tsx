"use client";

import { Breadcrumb, Breadcrumbs } from "bottega-ui";
import Link from "next/link";
import { Specimen, Specimens } from "@/shared/specimen";

function ThisPage({ name }: { name: string }) {
  return (
    <Breadcrumbs name={name}>
      <Breadcrumb href="/">Home</Breadcrumb>
      <Breadcrumb href="/docs">Docs</Breadcrumb>
      <Breadcrumb current>Breadcrumbs</Breadcrumb>
    </Breadcrumbs>
  );
}

function LongTrail({ name }: { name: string }) {
  return (
    <Breadcrumbs name={name}>
      <Breadcrumb href="/">Home</Breadcrumb>
      <Breadcrumb href="/docs">Docs</Breadcrumb>
      <Breadcrumb href="/docs/breadcrumbs">
        Breadcrumbs, where a page sits as links to the pages above it
      </Breadcrumb>
      <Breadcrumb current>A long trail wraps</Breadcrumb>
    </Breadcrumbs>
  );
}

export function BreadcrumbsStates() {
  return (
    <Specimens>
      <Specimen
        name="Wide"
        width="wide"
        note="From 40rem of their own width. Each link is ink at weight 700 with a 2px underline that thickens to 4px on hover and press. An Ahead Grey slash stands between breadcrumbs, and the current page is last, at weight 800 with no underline."
      >
        <ThisPage name="Breadcrumb, wide" />
      </Specimen>
      <Specimen
        name="A long trail wraps"
        width="wide"
        note="The row wraps with 8px between its rows, so a link's focus ring clears the row above it and the slashes beside it."
      >
        <LongTrail name="Breadcrumb, long trail" />
      </Specimen>
      <Specimen
        name="Narrow"
        note="The same breadcrumbs as Wide, below 40rem of their own width. Only the way back shows: an arrow pointing back and the parent page, 44px tall. The others and the slashes are neither shown nor read out."
      >
        <ThisPage name="Breadcrumb, narrow" />
      </Specimen>
      <Specimen
        name="Narrow, with a long parent page"
        note="The parent page's name wraps, and the arrow sits on its first line."
      >
        <LongTrail name="Breadcrumb, narrow with a long parent page" />
      </Specimen>
      <Specimen
        name="Narrow, reading right to left"
        note="On a page that reads right to left, the arrow turns round to point back."
      >
        <div dir="rtl">
          <ThisPage name="Breadcrumb, right to left" />
        </div>
      </Specimen>
      <Specimen
        name="Only the current page"
        note="Narrow, breadcrumbs that hold only the current page show it, so the landmark is never empty."
      >
        <Breadcrumbs name="Breadcrumb, only the current page">
          <Breadcrumb current>Home</Breadcrumb>
        </Breadcrumbs>
      </Specimen>
      <Specimen
        name="No current page"
        note="Narrow, breadcrumbs with no current page show their last link as the way back."
      >
        <Breadcrumbs name="Breadcrumb, no current page">
          <Breadcrumb href="/">Home</Breadcrumb>
          <Breadcrumb href="/docs">Docs</Breadcrumb>
          <Breadcrumb href="/docs/breadcrumbs">Breadcrumbs</Breadcrumb>
        </Breadcrumbs>
      </Specimen>
      <Specimen
        name="With your own link"
        width="wide"
        note="Docs is drawn by this site's own Next.js link, passed as render, and takes the same underline as the links beside it."
      >
        <Breadcrumbs name="Breadcrumb, with your own link">
          <Breadcrumb href="/">Home</Breadcrumb>
          <Breadcrumb render={<Link href="/docs" />}>Docs</Breadcrumb>
          <Breadcrumb current>Breadcrumbs</Breadcrumb>
        </Breadcrumbs>
      </Specimen>
    </Specimens>
  );
}
