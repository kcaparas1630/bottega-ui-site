// PROTOTYPE, throw away. Variant A, "The line": one stone ground, one
// yellow line down the left with numbered stops; each stop is a short
// Playdate-style claim beside the live thing that proves it.
import Link from "next/link";
import type { ReactNode } from "react";
import { readReceipts } from "../model/receipts";
import { familyHref, familyOf } from "@/shared/site-map";
import { familyLines, stops } from "./prototype-content";
import {
  allLimits,
  CloseActions,
  DemoPanel,
  StartSteps,
  StopBody,
  StopHeading,
} from "./prototype-parts";

const line =
  "absolute top-0 bottom-0 left-[35px] w-2.5 border-x-2 border-sign-ink bg-line-yellow md:left-[71px]";

function Stop({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="relative grid grid-cols-[2rem_minmax(0,1fr)] gap-x-5 md:grid-cols-[2.5rem_minmax(0,1fr)] md:gap-x-10">
      <span
        aria-hidden="true"
        className="relative z-10 mt-1 grid size-8 place-items-center rounded-full border-[3px] border-sign-ink bg-panel-white text-sm font-extrabold md:size-10 md:text-base"
      >
        {n}
      </span>
      <div className="grid gap-8">{children}</div>
    </div>
  );
}

export function VariantLine() {
  const receipts = readReceipts();

  return (
    <>
      <section className="relative bg-stone-ground px-6 py-16 md:px-14 md:py-24">
        <span aria-hidden="true" className={line} />
        <div className="grid gap-20 md:gap-28">
          {(["states", "motion", "keyboard"] as const).map((key, index) => (
            <Stop key={key} n={index + 1}>
              <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,32rem)] lg:gap-16">
                <div className="grid gap-5">
                  <StopHeading>{stops[key].heading}</StopHeading>
                  <StopBody lines={stops[key].body} />
                </div>
                <DemoPanel demo={key} />
              </div>
            </Stop>
          ))}

          <Stop n={4}>
            <div className="grid gap-5">
              <StopHeading>{stops.set.heading}</StopHeading>
              <StopBody lines={stops.set.body} />
            </div>
            <div className="grid max-w-5xl gap-8">
              {familyLines.map((group) => (
                <div key={group.name} className="grid gap-3">
                  <h3 className="text-lg font-extrabold">{group.name}</h3>
                  <ul className="flex flex-wrap gap-2.5">
                    {group.slugs.map((slug) => (
                      <li key={slug}>
                        <Link
                          href={familyHref(slug)}
                          className="inline-flex min-h-11 items-center rounded-control border-2 border-sign-ink bg-panel-white px-4 text-base font-bold hover:bg-line-yellow"
                        >
                          {familyOf(slug).name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Stop>

          <Stop n={5}>
            <StopHeading>{stops.numbers.heading}</StopHeading>
            <dl className="grid max-w-5xl grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
              {receipts.rows.map((row) => (
                <div
                  key={row.title}
                  className="grid content-start gap-2 border-t-[3px] border-sign-ink pt-4"
                >
                  <dt className="grid gap-1">
                    <span className="text-[clamp(3.25rem,6vw,5rem)] leading-[0.85] font-extrabold tracking-[-0.04em] tabular-nums">
                      {row.figure}
                    </span>
                    <span className="text-lg leading-snug font-extrabold">
                      {row.title}
                    </span>
                  </dt>
                  <dd className="text-base leading-relaxed font-medium text-timetable-grey">
                    {row.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Stop>

          <Stop n={6}>
            <StopHeading>{stops.limits.heading}</StopHeading>
            <dl className="grid max-w-5xl gap-6 md:grid-cols-3">
              {allLimits.map((limit) => (
                <div key={limit.title} className="grid content-start gap-1">
                  <dt className="text-lg font-extrabold">{limit.title}</dt>
                  <dd className="text-base font-medium text-timetable-grey">
                    {limit.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Stop>

          <Stop n={7}>
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,32rem)] lg:gap-16">
              <div className="grid gap-5">
                <StopHeading>{stops.start.heading}</StopHeading>
                <StopBody lines={stops.start.body} />
              </div>
              <StartSteps tone="stone" />
            </div>
          </Stop>
        </div>
      </section>

      <section className="relative bg-sign-ink px-6 pb-16 text-panel-white md:px-14 md:pb-20">
        <span
          aria-hidden="true"
          className="absolute top-0 left-[35px] h-16 w-2.5 bg-line-yellow md:left-[71px]"
        />
        <div className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-5 pt-16 md:grid-cols-[2.5rem_minmax(0,1fr)] md:gap-x-10">
          <span
            aria-hidden="true"
            className="relative z-10 -ml-2 size-12 rounded-full border-[6px] border-line-yellow bg-sign-ink md:-ml-1 md:size-12"
          />
          <div className="grid gap-8">
            <StopHeading className="text-[clamp(3rem,7vw,5.5rem)]">
              {stops.close.heading}
            </StopHeading>
            <CloseActions />
          </div>
        </div>
      </section>
    </>
  );
}
