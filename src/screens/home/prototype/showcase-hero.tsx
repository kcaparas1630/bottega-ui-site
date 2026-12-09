"use client";

// PROTOTYPE round 3, throw away. The reopened hero: the first screen is the
// proof. Four small apps share one package; picking a look re-skins the
// whole hero (ground, type, corners, every component) through the theme
// tokens alone. It opens on the house look, plays through the others once,
// and stops when someone takes over.
import { Fraunces, JetBrains_Mono, Nunito } from "next/font/google";
import { useEffect, useState } from "react";
import { InstallActions } from "../ui/install-actions";
import { looks } from "./looks";
import { BloomScene, HouseScene, MaisonScene, NightScene } from "./scenes";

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

const scenes = [HouseScene, NightScene, MaisonScene, BloomScene];
const firstHold = 2600;
const hold = 5200;

export function ShowcaseHero({ version }: { version: string }) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [resting, setResting] = useState(false);
  const [started, setStarted] = useState(false);
  const look = looks[at];
  const wait = started ? hold : firstHold;

  useEffect(() => {
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || resting) return;
    const timer = window.setTimeout(() => {
      const shown =
        document.documentElement.dataset.protoActive === "H" &&
        window.scrollY < 320;
      if (!shown) {
        setResting(true);

        return;
      }
      const next = (at + 1) % looks.length;
      setStarted(true);
      setAt(next);
      if (next === 0) setPlaying(false);
    }, wait);

    return () => {
      window.clearTimeout(timer);
    };
  }, [at, playing, resting, wait]);

  // Scrolling away rests the show; coming back to the top resumes it.
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 320) setResting(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const stop = () => {
    setPlaying(false);
  };

  return (
    <section
      aria-labelledby="claim"
      data-look={look.key}
      style={look.variables}
      className={`proto-show ${mono.variable} ${serif.variable} ${round.variable} bg-stone-ground px-6 pt-8 pb-12 font-house text-sign-ink md:px-14 lg:grid lg:min-h-[calc(100svh-72px)] lg:content-center lg:pt-8 lg:pb-10`}
      onPointerDown={stop}
      onKeyDown={stop}
      onFocusCapture={stop}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setResting(true);
      }}
      onPointerLeave={() => {
        setResting(false);
      }}
    >
      <div className="mx-auto grid w-full max-w-[92rem] gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <h1
          id="claim"
          className="text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-balance lg:col-span-2"
        >
          Looks like you made it.
        </h1>
        <p className="max-w-[40rem] text-lg leading-relaxed font-medium text-timetable-grey md:text-xl">
          One package of React components. Change a few tokens and the look is
          yours. The keyboard and the accessibility are already done.
        </p>
        <div className="grid gap-1 lg:justify-items-end">
          <InstallActions tone="stone" />
          <p className="text-sm font-bold text-timetable-grey">
            v{version} ·{" "}
            <a
              className="inline-flex min-h-11 items-center underline underline-offset-4"
              href="/llms.txt"
            >
              or hand llms.txt to your agent
            </a>
          </p>
        </div>

        <div className="grid gap-3 lg:col-span-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p id="look-label" className="text-base font-extrabold">
              Same components, four looks
            </p>
            <div
              role="group"
              aria-labelledby="look-label"
              className="flex flex-wrap items-center gap-2"
            >
              {looks.map((option, index) => (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={index === at}
                  data-timed={
                    index === at && playing && !resting ? "" : undefined
                  }
                  style={
                    { "--hold": `${String(wait)}ms` } as React.CSSProperties
                  }
                  className="proto-look"
                  onClick={() => {
                    setAt(index);
                    stop();
                  }}
                >
                  {option.name}
                </button>
              ))}
              <button
                type="button"
                className="proto-look proto-look--quiet"
                onClick={(event) => {
                  event.stopPropagation();
                  setStarted(true);
                  setPlaying(!playing);
                }}
                onPointerDown={(event) => {
                  event.stopPropagation();
                }}
                onFocus={(event) => {
                  event.stopPropagation();
                }}
                onKeyDown={(event) => {
                  event.stopPropagation();
                }}
              >
                {playing ? "Pause" : "Play"}
              </button>
            </div>
          </div>
          <p className="text-base font-medium text-timetable-grey">
            {look.made}{" "}
            {look.tokens === 0
              ? "No tokens changed."
              : "Only the theme changed."}
          </p>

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
        </div>
      </div>
    </section>
  );
}
