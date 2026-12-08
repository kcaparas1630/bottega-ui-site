// PROTOTYPE round 2, throw away. Variant E, "Posters": each pillar is one
// full-screen poster. A single word at billboard scale runs edge to edge
// and drifts sideways as you scroll; the live component sits on top of it
// in a white window.
import { LiveDemo } from "../ui/live-demo";
import { pillars, RoundTwoClose } from "./round-two-parts";

const looks = {
  style: {
    ground: "bg-line-yellow text-sign-ink",
    word: "text-sign-ink",
    demo: "states",
    slot: "min-h-[15rem]",
  },
  motion: {
    ground: "bg-sign-ink text-panel-white",
    word: "text-line-yellow",
    demo: "autoMotion",
    slot: "min-h-[8rem]",
  },
  keyboard: {
    ground: "bg-stone-ground text-sign-ink",
    word: "text-panel-white",
    demo: "keys",
    slot: "min-h-[12rem]",
  },
  accessibility: {
    ground: "bg-sign-ink text-panel-white",
    word: "text-panel-white",
    demo: "error",
    slot: "min-h-[13rem]",
  },
} as const;

export function VariantPosters() {
  return (
    <>
      {pillars.map((pillar, index) => {
        const look = looks[pillar.key];

        return (
          <section
            key={pillar.key}
            className={`relative grid min-h-[100svh] content-end overflow-hidden px-6 pt-[34vw] pb-20 lg:pt-[20vw] md:px-14 ${look.ground}`}
          >
            <span
              aria-hidden="true"
              className={`proto-drift ${index % 2 === 1 ? "proto-drift--back" : ""} pointer-events-none absolute inset-x-0 top-[4%] text-center text-[clamp(8rem,34vw,30rem)] leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap ${look.word}`}
            >
              {pillar.word}
            </span>
            <div className="relative mx-auto grid w-full max-w-3xl gap-10">
              <div className="mx-auto w-full max-w-xl rounded-[10px] border-2 border-sign-ink bg-panel-white p-6 text-sign-ink md:p-10">
                <div className="proto-zoom-md">
                  <LiveDemo name={look.demo} className={look.slot} />
                </div>
              </div>
              <div className="t-stagger grid gap-3 text-center">
                <h2 className="t-stagger-line t-stagger-line--1 text-[clamp(2rem,4vw,3rem)] leading-none font-extrabold tracking-[-0.03em]">
                  {pillar.heading}
                </h2>
                <p className="t-stagger-line t-stagger-line--2 mx-auto max-w-md text-lg leading-relaxed font-bold">
                  {pillar.line}
                </p>
              </div>
            </div>
          </section>
        );
      })}
      <RoundTwoClose ground="yellow" />
    </>
  );
}
