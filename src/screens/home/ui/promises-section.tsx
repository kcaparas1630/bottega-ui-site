import { promises } from "../model/home-content";
import { PromiseDemo } from "./promise-demo";
import { WindowDots } from "./window-dots";

export function PromisesSection() {
  return (
    <section className="bg-sign-ink px-9 py-14 md:px-[88px] md:py-16">
      <div
        data-reveal-item
        className="overflow-hidden rounded-[10px] border-2 border-sign-ink bg-panel-white text-sign-ink"
      >
        <div className="flex h-10 items-center justify-between border-b-2 border-disabled-fill px-4">
          <WindowDots />
          <span className="text-sm font-bold text-timetable-grey">
            Live bottega-ui components
          </span>
        </div>
        <div
          role="region"
          aria-label="Live components"
          tabIndex={0}
          className="flex snap-x snap-mandatory overflow-x-auto focus-visible:focus-ring lg:grid lg:grid-cols-3 lg:overflow-visible"
        >
          {promises.map(({ heading, demo, slot }) => (
            <article
              key={heading}
              className="grid w-[84%] shrink-0 snap-start content-start gap-5 border-r-2 border-disabled-fill p-6 last:border-r-0 sm:w-[60%] md:p-8 lg:w-auto"
            >
              <h2 className="text-xl leading-tight font-extrabold">
                {heading}
              </h2>
              <PromiseDemo
                name={demo}
                className={`grid content-center ${slot}`}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
