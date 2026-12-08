// PROTOTYPE, throw away. Variant B, "Yellow run": Playdate's structure
// taken straight. One yellow ground for the whole selling run, one narrow
// centred column, a part name, two short paragraphs, then the thing itself.
// The numbers become an ink spec sheet. No line. Breaks the One Drench Rule
// on purpose, to see what that buys.
import Link from "next/link";
import { readReceipts } from "../model/receipts";
import { families, familyHref } from "@/shared/site-map";
import { stops } from "./prototype-content";
import {
  allLimits,
  CloseActions,
  DemoPanel,
  StartSteps,
  StopBody,
  StopHeading,
} from "./prototype-parts";

export function VariantYellowRun() {
  const receipts = readReceipts();

  return (
    <>
      <section className="bg-line-yellow px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-[42rem] gap-24 md:gap-32">
          {(["states", "motion", "keyboard"] as const).map((key) => (
            <div key={key} className="grid gap-6">
              <StopHeading>{stops[key].heading}</StopHeading>
              <StopBody lines={stops[key].body} />
              <DemoPanel demo={key} className="mt-2" />
            </div>
          ))}

          <div className="grid gap-6">
            <StopHeading>{stops.set.heading}</StopHeading>
            <StopBody lines={stops.set.body} />
            <ul className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {families.map((family) => (
                <li key={family.slug}>
                  <Link
                    href={familyHref(family.slug)}
                    className="grid min-h-20 content-between gap-2 rounded-panel border-2 border-sign-ink bg-panel-white p-4 hover:bg-stone-ground"
                  >
                    <span className="text-lg leading-tight font-extrabold">
                      {family.name}
                    </span>
                    <span className="text-sm font-medium text-timetable-grey">
                      {family.components.length === 1
                        ? "1 component"
                        : `${String(family.components.length)} components`}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-sign-ink px-6 py-20 text-panel-white md:py-28">
        <div className="mx-auto grid max-w-[42rem] gap-24">
          <div className="grid gap-8">
            <StopHeading>{stops.numbers.heading}</StopHeading>
            <dl className="grid gap-x-10 sm:grid-cols-2">
              {receipts.rows.map((row) => (
                <div
                  key={row.title}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-b-2 border-panel-white/20 py-4"
                >
                  <dt className="text-base leading-snug font-bold text-panel-white/80">
                    {row.title}
                  </dt>
                  <dd className="text-4xl font-extrabold tracking-[-0.03em] text-line-yellow tabular-nums">
                    {row.figure}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-6">
            <StopHeading>{stops.limits.heading}</StopHeading>
            <dl className="grid gap-5">
              {allLimits.map((limit) => (
                <div key={limit.title} className="grid gap-1">
                  <dt className="text-lg font-extrabold">{limit.title}</dt>
                  <dd className="text-base font-medium text-panel-white/70">
                    {limit.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-6">
            <StopHeading>{stops.start.heading}</StopHeading>
            <StopBody lines={stops.start.body} />
            <StartSteps tone="ink" />
          </div>

          <div className="grid gap-8 border-t-2 border-panel-white/20 pt-16">
            <StopHeading className="text-[clamp(3rem,7vw,5rem)]">
              {stops.close.heading}
            </StopHeading>
            <CloseActions />
          </div>
        </div>
      </section>
    </>
  );
}
