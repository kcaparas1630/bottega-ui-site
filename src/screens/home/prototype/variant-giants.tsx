// PROTOTYPE round 2, throw away. Variant F, "Giants": the hero's idea,
// repeated. The hero is one giant working Switch; here every pillar is one
// giant working component that fills the screen. No windows, no cards:
// the component is the picture. Scaled whole, never restyled.
import type { ReactNode } from "react";
import { LiveDemo } from "../ui/live-demo";
import { pillars, RoundTwoClose } from "./round-two-parts";

function Giant({
  index,
  ground,
  children,
}: {
  index: number;
  ground: string;
  children: ReactNode;
}) {
  const pillar = pillars[index];

  return (
    <section
      className={`grid min-h-[92svh] content-center gap-12 overflow-hidden px-6 py-20 md:gap-16 md:px-14 md:py-28 ${ground}`}
    >
      <div className="t-stagger mx-auto grid w-full max-w-7xl gap-3">
        <h2 className="t-stagger-line t-stagger-line--1 text-[clamp(2.75rem,6vw,5rem)] leading-none font-extrabold tracking-[-0.04em]">
          {pillar.heading}
        </h2>
        <p className="t-stagger-line t-stagger-line--2 max-w-xl text-xl leading-relaxed font-bold md:text-2xl">
          {pillar.line}
        </p>
      </div>
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}

export function VariantGiants() {
  return (
    <>
      <Giant index={0} ground="bg-line-yellow text-sign-ink">
        <div className="proto-giant-check">
          <LiveDemo name="stateNames" className="min-h-[11rem]" />
        </div>
      </Giant>

      <Giant index={1} ground="bg-stone-ground text-sign-ink">
        <div className="proto-giant-step">
          <LiveDemo name="grammar" className="min-h-[4.5rem]" />
        </div>
      </Giant>

      <Giant index={2} ground="bg-sign-ink text-panel-white">
        <div className="proto-giant-keys grid gap-10 text-sign-ink">
          <LiveDemo name="keys" className="min-h-[14rem]" />
        </div>
      </Giant>

      <Giant index={3} ground="bg-panel-white text-sign-ink">
        <div className="proto-giant-field max-w-[24rem]">
          <LiveDemo name="error" className="min-h-[13rem]" />
        </div>
      </Giant>

      <RoundTwoClose ground="ink" />
    </>
  );
}
