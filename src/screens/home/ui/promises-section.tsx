import { promises } from "../model/home-content";
import { PromiseDemo } from "./promise-demo";

export function PromisesSection() {
  return (
    <section
      aria-label="Live components"
      className="bg-sign-ink px-6 py-14 text-panel-white md:px-14 md:py-16"
    >
      <div
        tabIndex={0}
        aria-label="Swipe for more"
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pb-3 md:scroll-px-14 focus-visible:focus-ring md:-mx-14 md:px-14 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-10 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {promises.map(({ heading, body, demo, slot }) => (
          <article
            key={heading}
            data-reveal-item
            className="grid w-[84%] shrink-0 snap-start content-start gap-5 border-t-2 border-panel-white/25 pt-6 sm:w-[60%] lg:w-auto"
          >
            <h2 className="text-2xl leading-tight font-extrabold">{heading}</h2>
            <p className="text-base leading-relaxed font-medium text-panel-white/70">
              {body}
            </p>
            <div className="rounded-panel bg-panel-white p-6 text-sign-ink">
              <PromiseDemo
                name={demo}
                className={`grid content-center ${slot}`}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
