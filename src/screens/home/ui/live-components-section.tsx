import { liveDemos } from "../model/home-content";
import { LiveDemo } from "./live-demo";
import { ProductWindow } from "@/shared/ui";

export function LiveComponentsSection() {
  return (
    <section className="bg-stone-ground px-6 py-12 md:px-14 md:py-14">
      <ProductWindow data-reveal-item caption="Live bottega-ui components">
        <div
          role="region"
          aria-label="Live components"
          tabIndex={0}
          className="flex snap-x snap-mandatory overflow-x-auto focus-visible:focus-ring lg:grid lg:grid-cols-3 lg:overflow-visible"
        >
          {liveDemos.map(({ heading, demo, slot }) => (
            <article
              key={heading}
              className="grid w-[84%] shrink-0 snap-start content-start gap-5 border-r-2 border-disabled-fill p-6 last:border-r-0 sm:w-[60%] lg:w-auto"
            >
              <h2 className="text-xl leading-tight font-extrabold">
                {heading}
              </h2>
              <LiveDemo name={demo} className={`grid content-center ${slot}`} />
            </article>
          ))}
        </div>
      </ProductWindow>
    </section>
  );
}
