// PROTOTYPE, throw away. Variant D, "Objects": Playdate's method. Each
// chapter is one live bottega-ui component shown big on its own field,
// the way Playdate shows the device whole, opened up and in the hand;
// a short part name and two lines of copy beside it. Motion is the
// transitions.dev texts reveal and spinning counter. No line, no stops.
import "./transitions.css";
import Link from "next/link";
import type { ReactNode } from "react";
import { readReceipts } from "../model/receipts";
import { LiveDemo } from "../ui/live-demo";
import { readPackageFigures } from "@/shared/package-facts";
import { families, familyHref } from "@/shared/site-map";
import { CodeBlock } from "@/shared/ui";
import { ObjectsMotion } from "./objects-motion";
import { allLimits, CloseActions } from "./prototype-parts";

const heading =
  "text-[clamp(2.75rem,5vw,3.75rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance";

function Copy({
  title,
  lines,
  tone = "ink",
}: {
  title: string;
  lines: readonly ReactNode[];
  tone?: "ink" | "white";
}) {
  return (
    <div className="t-stagger grid content-start gap-5">
      <h2 className={`t-stagger-line t-stagger-line--1 ${heading}`}>{title}</h2>
      {lines.map((line, index) => (
        <p
          key={index}
          className={`t-stagger-line t-stagger-line--${String(index + 2)} max-w-[30rem] text-lg leading-relaxed font-medium ${tone === "white" ? "text-panel-white/85" : ""}`}
        >
          {line}
        </p>
      ))}
    </div>
  );
}

function Chapter({
  ground,
  flip = false,
  copy,
  object,
}: {
  ground: string;
  flip?: boolean;
  copy: ReactNode;
  object: ReactNode;
}) {
  return (
    <section className={`${ground} overflow-hidden px-6 py-20 md:px-14 md:py-32`}>
      <div
        className={`mx-auto grid max-w-6xl items-center gap-12 lg:gap-16 ${flip ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]" : "lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)]"}`}
      >
        <div className={flip ? "lg:order-2" : ""}>{copy}</div>
        <div
          className={`grid justify-items-start lg:justify-items-center ${flip ? "lg:order-1" : ""}`}
        >
          {object}
        </div>
      </div>
    </section>
  );
}

const startCode = `/* app/globals.css */
@import "tailwindcss";
@import "bottega-ui/styles.css";

// app/checkout/gift.tsx
"use client";
import { Switch } from "bottega-ui";

<Switch label="Gift wrap" />`;

export function VariantObjects() {
  const receipts = readReceipts();
  const figures = readPackageFigures();

  const specs: readonly { label: string; value: ReactNode }[] = [
    { label: "Tests passing", value: <Reel n={figures.tests} /> },
    { label: "In a real browser", value: <Reel n={figures.browserTests} /> },
    {
      label: "States matched by screenshot",
      value: <Reel n={figures.screenshotStates} />,
    },
    {
      label: "Violations found by axe",
      value: <Reel n={figures.accessibilityViolations} />,
    },
    { label: "Components", value: <Reel n={figures.components} /> },
    { label: "Families", value: <Reel n={figures.families} /> },
    { label: "Needs", value: "React 19, Tailwind CSS v4" },
    { label: "Licence", value: "MIT" },
    { label: "Version", value: receipts.version },
    { label: "Install", value: "npm install bottega-ui" },
  ];

  return (
    <>
      <Chapter
        ground="bg-line-yellow"
        copy={
          <Copy
            title="The style."
            lines={[
              "Every component is drawn in every state: rest, hover, focus, pressed, checked, mixed and disabled.",
              <strong key="b">
                One look, all the way down. Go on, press them.
              </strong>,
            ]}
          />
        }
        object={
          <div className="proto-object w-full max-w-[20rem]">
            <LiveDemo name="states" className="min-h-[15rem]" />
          </div>
        }
      />

      <Chapter
        ground="bg-stone-ground"
        flip
        copy={
          <Copy
            title="The motion."
            lines={[
              "Moving between steps travels; it does not jump. The timing ships with the package.",
              <strong key="b">
                It is playing now. Take over whenever you like; reduced motion
                turns it off.
              </strong>,
            ]}
          />
        }
        object={
          <div className="proto-object w-full max-w-[19rem]">
            <LiveDemo name="autoMotion" className="min-h-[8rem]" />
          </div>
        }
      />

      <Chapter
        ground="bg-panel-white"
        copy={
          <Copy
            title="The keyboard."
            lines={[
              "Put the mouse down. Type a country, move with the arrows, choose with Enter, leave with Esc.",
              <strong key="b">
                Every key is tested in a real browser, on every component.
              </strong>,
            ]}
          />
        }
        object={
          <div className="proto-object w-full max-w-[20rem]">
            <LiveDemo name="keys" className="min-h-[12rem]" />
          </div>
        }
      />

      <Chapter
        ground="bg-stone-ground"
        flip
        copy={
          <Copy
            title="The accessibility."
            lines={[
              "Press Check it. The error is tied to its field, so a screen reader reads it out with the label.",
              <strong key="b">
                axe scans every state on every test run, and has found nothing.
              </strong>,
            ]}
          />
        }
        object={
          <div className="proto-object w-full max-w-[20rem]">
            <LiveDemo name="error" className="min-h-[13rem]" />
          </div>
        }
      />

      <section className="bg-line-yellow px-6 py-20 md:px-14 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12">
          <Copy
            title="The set."
            lines={[
              `${String(figures.families)} families, ${String(figures.components)} components. A small set, each one finished.`,
            ]}
          />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {families.map((family) => (
              <li key={family.slug}>
                <Link
                  href={familyHref(family.slug)}
                  className="grid min-h-16 content-between sm:min-h-28 gap-3 rounded-panel border-2 border-sign-ink bg-panel-white p-5 transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 motion-reduce:transition-none"
                >
                  <span className="text-xl leading-tight font-extrabold">
                    {family.name}
                  </span>
                  <span className="hidden text-sm font-medium text-timetable-grey sm:block">
                    {family.detail}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sign-ink px-6 py-20 text-panel-white md:px-14 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-24">
          <div className="grid gap-10">
            <Copy tone="white" title="The specs." lines={[]} />
            <dl className="grid gap-x-16 md:grid-cols-2">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-b-2 border-panel-white/15 py-4"
                >
                  <dt className="text-base font-bold text-panel-white/75">
                    {spec.label}
                  </dt>
                  <dd className="text-right text-2xl font-extrabold text-line-yellow md:text-3xl">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-8">
            <Copy tone="white" title="What it does not do." lines={[]} />
            <dl className="grid gap-8 md:grid-cols-3">
              {allLimits.map((limit) => (
                <div key={limit.title} className="grid content-start gap-2">
                  <dt className="text-xl font-extrabold">{limit.title}</dt>
                  <dd className="text-base font-medium text-panel-white/70">
                    {limit.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="grid gap-8">
              <Copy
                tone="white"
                title="Start with one install."
                lines={[
                  "Add the stylesheet after Tailwind, then use any component. One command upgrades every app that uses it.",
                ]}
              />
              <CloseActions />
            </div>
            <CodeBlock code={startCode} label="Install and use" />
          </div>
        </div>
      </section>

      <ObjectsMotion />
    </>
  );
}

function Reel({ n }: { n: number }) {
  return (
    <span className="t-reel" data-reel={n}>
      {n}
    </span>
  );
}
