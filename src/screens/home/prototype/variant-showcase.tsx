// PROTOTYPE round 3, throw away. What sits under the showcase hero: four
// plain reasons, said once each, then the install. No components on show;
// the hero already did that. Copy is a draft for Kent.
import { readPackageFigures } from "@/shared/package-facts";
import { RoundTwoClose } from "./round-two-parts";

export function VariantShowcase() {
  const figures = readPackageFigures();
  const reasons = [
    {
      head: "The look is yours.",
      body: "Colour, type, corners and motion are tokens. Change them and every component follows. You never fork the source.",
    },
    {
      head: "The hard parts are done.",
      body: `Arrow keys, focus, errors read out loud. ${String(figures.browserTests)} tests run in a real browser, and axe has found ${String(figures.accessibilityViolations)} problems.`,
    },
    {
      head: "You install it. You don't copy it.",
      body: "Fixes arrive with npm update. Your look stays where you put it.",
    },
    {
      head: "Your agent can use it.",
      body: "One llms.txt describes every component, so the code it writes is the code in the docs.",
    },
  ];

  return (
    <>
      <section className="bg-stone-ground px-6 py-24 text-sign-ink md:px-14 md:py-36">
        <div className="mx-auto grid max-w-[92rem] gap-14">
          <h2 className="t-stagger max-w-[18ch] text-[clamp(2.5rem,6vw,5rem)] leading-[0.92] font-extrabold tracking-[-0.04em]">
            <span className="t-stagger-line t-stagger-line--1 block">
              Those three were the same package.
            </span>
          </h2>
          <ol className="grid gap-x-12 gap-y-12 border-t-2 border-sign-ink pt-10 md:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason.head} className="t-stagger grid gap-3">
                <h3 className="t-stagger-line t-stagger-line--1 text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-extrabold tracking-[-0.02em]">
                  {reason.head}
                </h3>
                <p className="t-stagger-line t-stagger-line--2 max-w-[34rem] text-lg leading-relaxed font-medium text-timetable-grey">
                  {reason.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <RoundTwoClose ground="yellow" />
    </>
  );
}
