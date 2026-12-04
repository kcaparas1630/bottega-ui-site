import { promises } from "../model/home-content";
import { PromiseDemo } from "./promise-demo";

export function PromisesSection() {
  return (
    <section
      aria-label="Three promises"
      className="bg-sign-ink px-9 py-28 text-panel-white md:px-[88px]"
    >
      <div className="grid gap-24">
        {promises.map(({ heading, body, demo, slot }, index) => {
          const demoOnTheLeft = index % 2 === 1;

          return (
            <article
              key={heading}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-24"
            >
              <div
                data-reveal-item
                className={`grid max-w-[34rem] gap-5 ${demoOnTheLeft ? "lg:order-2" : ""}`}
              >
                <h2 className="text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance">
                  {heading}
                </h2>
                <p className="text-lg leading-relaxed font-medium text-panel-white/70">
                  {body}
                </p>
              </div>
              <div
                data-slide={demoOnTheLeft ? "left" : "right"}
                className="rounded-panel bg-panel-white p-6 text-sign-ink md:p-10"
              >
                <PromiseDemo
                  name={demo}
                  className={`grid content-center ${slot}`}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
