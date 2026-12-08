// PROTOTYPE, throw away. Variant C, "Line map": the line runs down the
// middle of a stone ground and the stops alternate sides, claim on one side
// and the live thing on the other. The set is drawn as a metro map with
// three lines, and the numbers as an ink departures board.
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

const rail = "border-x-2 border-sign-ink bg-line-yellow";

function Marker() {
  return (
    <span
      aria-hidden="true"
      className="relative z-10 mt-2 block size-9 rounded-full border-[3px] border-sign-ink bg-panel-white"
    />
  );
}

function SideStop({
  flip,
  text,
  thing,
}: {
  flip: boolean;
  text: ReactNode;
  thing: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-5 gap-y-8 lg:grid-cols-[minmax(0,1fr)_2.25rem_minmax(0,1fr)] lg:gap-x-14">
      <div
        className={`row-span-2 lg:row-span-1 ${flip ? "lg:col-start-2" : "lg:col-start-2"} lg:row-start-1`}
      >
        <Marker />
      </div>
      <div
        className={`grid content-start gap-5 ${flip ? "lg:col-start-3 lg:row-start-1" : "lg:col-start-1 lg:row-start-1 lg:justify-items-end lg:text-right"}`}
      >
        {text}
      </div>
      <div
        className={`col-start-2 ${flip ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-3 lg:row-start-1"}`}
      >
        {thing}
      </div>
    </div>
  );
}

export function VariantLineMap() {
  const receipts = readReceipts();
  const demos = ["states", "motion", "keyboard"] as const;

  return (
    <>
      <section className="relative bg-stone-ground px-6 py-16 md:px-14 md:py-24">
        <span
          aria-hidden="true"
          className={`absolute top-0 bottom-0 left-[37px] w-2.5 md:left-[69px] lg:left-[calc(50%-5px)] ${rail}`}
        />
        <div className="relative mx-auto grid max-w-6xl gap-20 md:gap-28">
          {demos.map((key, index) => (
            <SideStop
              key={key}
              flip={index % 2 === 1}
              text={
                <>
                  <StopHeading>{stops[key].heading}</StopHeading>
                  <StopBody lines={stops[key].body} />
                </>
              }
              thing={<DemoPanel demo={key} />}
            />
          ))}

          <div className="relative z-10 grid gap-8 rounded-[10px] border-2 border-sign-ink bg-panel-white p-6 md:p-10">
            <div className="grid gap-4">
              <StopHeading>{stops.set.heading}</StopHeading>
              <StopBody lines={stops.set.body} />
            </div>
            <div className="grid gap-10">
              {familyLines.map((group) => (
                <div key={group.name} className="grid gap-4">
                  <h3 className="text-lg font-extrabold">
                    {group.name} line
                  </h3>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute top-[11px] right-0 left-0 h-2.5 border-y-2 border-x-0 ${rail} hidden md:block`}
                    />
                    <ul className="relative flex flex-wrap gap-x-2 gap-y-5 md:flex-nowrap md:justify-between">
                      {group.slugs.map((slug) => (
                        <li key={slug} className="md:grid md:justify-items-center">
                          <Link
                            href={familyHref(slug)}
                            className="group grid min-h-11 items-center gap-2 text-base font-bold md:justify-items-center"
                          >
                            <span
                              aria-hidden="true"
                              className="hidden size-8 rounded-full border-[3px] border-sign-ink bg-panel-white group-hover:bg-line-yellow md:block"
                            />
                            <span className="rounded-control border-2 border-sign-ink px-3 py-1.5 md:border-0 md:p-0 md:text-sm md:underline md:decoration-2 md:underline-offset-4">
                              {familyOf(slug).name}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <SideStop
            flip={false}
            text={
              <>
                <StopHeading>{stops.numbers.heading}</StopHeading>
                <p className="text-lg font-medium">
                  Version {receipts.version}, read from the package.
                </p>
              </>
            }
            thing={
              <dl className="grid rounded-panel bg-sign-ink p-6 text-panel-white md:p-8">
                {receipts.rows.map((row) => (
                  <div
                    key={row.title}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-b-2 border-panel-white/15 py-3 last:border-b-0"
                  >
                    <dt className="text-base font-bold">{row.title}</dt>
                    <dd className="text-4xl font-extrabold text-line-yellow tabular-nums">
                      {row.figure}
                    </dd>
                  </div>
                ))}
              </dl>
            }
          />

          <SideStop
            flip
            text={
              <>
                <StopHeading>{stops.limits.heading}</StopHeading>
                <dl className="grid gap-4">
                  {allLimits.map((limit) => (
                    <div key={limit.title} className="grid gap-1">
                      <dt className="text-lg font-extrabold">{limit.title}</dt>
                      <dd className="text-base font-medium text-timetable-grey">
                        {limit.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </>
            }
            thing={
              <div className="grid gap-5">
                <StopHeading>{stops.start.heading}</StopHeading>
                <StopBody lines={stops.start.body} />
              </div>
            }
          />

          <div className="relative z-10 mx-auto w-full max-w-3xl">
            <StartSteps tone="stone" />
          </div>
        </div>
      </section>

      <section className="relative bg-sign-ink px-6 pt-20 pb-16 text-panel-white md:px-14">
        <span
          aria-hidden="true"
          className="absolute top-0 left-[37px] h-20 w-2.5 bg-line-yellow md:left-[69px] lg:left-[calc(50%-5px)]"
        />
        <div className="mx-auto grid max-w-3xl gap-8 lg:justify-items-center lg:text-center">
          <span
            aria-hidden="true"
            className="relative -ml-[5px] block size-12 rounded-full border-[6px] border-line-yellow bg-sign-ink md:ml-[1px] lg:ml-0"
          />
          <StopHeading className="text-[clamp(3rem,7vw,5.5rem)]">
            {stops.close.heading}
          </StopHeading>
          <CloseActions />
        </div>
      </section>
    </>
  );
}
