"use client";

// PROTOTYPE round 3, throw away. The reopened hero: the first screen is the
// proof. Three small apps share one package; picking a look re-skins the
// whole hero (ground, type, corners, every component) through the theme
// tokens alone. It plays by itself until someone touches it.
import { Fraunces, JetBrains_Mono, Nunito } from "next/font/google";
import { useEffect, useState } from "react";
import { InstallActions } from "../ui/install-actions";
import { looks } from "./looks";
import { BloomScene, MaisonScene, NightScene } from "./scenes";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--proto-mono",
  display: "swap",
});
const serif = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--proto-serif",
  display: "swap",
});
const round = Nunito({
  subsets: ["latin"],
  variable: "--proto-round",
  display: "swap",
});

const scenes = [NightScene, MaisonScene, BloomScene];
const holdFor = 5200;

export function ShowcaseHero({ version }: { version: string }) {
  const [at, setAt] = useState(0);
  const [taken, setTaken] = useState(false);
  const look = looks[at];

  useEffect(() => {
    if (taken || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.documentElement.dataset.protoActive !== "H") return;
      setAt((now) => (now + 1) % looks.length);
    }, holdFor);

    return () => {
      window.clearInterval(timer);
    };
  }, [taken]);

  const take = () => {
    setTaken(true);
  };

  return (
    <section
      aria-labelledby="claim"
      data-look={look.key}
      style={look.variables}
      className={`proto-show ${mono.variable} ${serif.variable} ${round.variable} bg-stone-ground px-6 pt-8 pb-12 font-house text-sign-ink md:px-14 lg:grid lg:min-h-[calc(100svh-72px)] lg:content-center lg:pt-10 lg:pb-14`}
      onPointerDown={take}
      onKeyDown={take}
    >
      <div className="mx-auto grid w-full max-w-[92rem] items-end gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-y-7">
        <div className="grid gap-3">
          <h1
            id="claim"
            className="text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-balance"
          >
            Looks like you made it.
          </h1>
          <p className="max-w-[38rem] text-lg leading-relaxed font-medium text-timetable-grey md:text-xl">
            One package of React components. Change a few tokens and the look is
            yours. The keyboard, the accessibility and the motion are already
            done.
          </p>
        </div>
        <div className="order-last grid gap-3 lg:order-none lg:justify-items-end">
          <InstallActions tone="stone" />
          <p className="text-sm font-bold text-timetable-grey">
            v{version} ·{" "}
            <a className="underline underline-offset-4" href="/llms.txt">
              or hand llms.txt to your agent
            </a>
          </p>
        </div>

        <div className="grid gap-4 lg:col-span-2">
          <div
            role="group"
            aria-label="Look"
            className="flex flex-wrap items-center gap-2"
          >
            {looks.map((option, index) => (
              <button
                key={option.key}
                type="button"
                aria-pressed={index === at}
                className="proto-look"
                onClick={() => {
                  setAt(index);
                }}
              >
                {option.name}
              </button>
            ))}
            <p className="ml-auto hidden text-sm font-bold text-timetable-grey md:block">
              {look.made} {look.tokens} tokens changed.
            </p>
          </div>

          <div className="proto-scene-frame rounded-panel border-2 border-ink-edge bg-panel-white p-5 md:p-8">
            {scenes.map((Scene, index) => (
              <div
                key={looks[index].key}
                className="proto-scene"
                data-on={index === at ? "" : undefined}
                inert={index !== at}
              >
                <Scene />
              </div>
            ))}
          </div>
          <p className="text-sm font-bold text-timetable-grey md:hidden">
            {look.made} {look.tokens} tokens changed.
          </p>
        </div>
      </div>
    </section>
  );
}
