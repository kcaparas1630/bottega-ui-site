"use client";

// PROTOTYPE round 3, throw away. The reopened hero: the first screen is the
// proof. Four small apps share one package; picking a look re-skins the
// whole hero (ground, type, corners, every component) through the theme
// tokens alone. It opens on the house look, plays through the others once,
// and stops when someone takes over.
import { Fraunces, JetBrains_Mono, Nunito } from "next/font/google";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { InstallActions } from "../ui/install-actions";
import { JobTicket, materialsOf } from "./job-ticket";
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

// transitions.dev 04, text states swap: the old words leave upward, the new
// ones settle in from below.
function SwapText({ text }: { text: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (text === shown || !el.current) return;
    const dur =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--text-swap-dur",
        ),
      ) || 150;
    el.current.classList.add("is-exit");
    const timer = window.setTimeout(() => {
      setShown(text);
    }, dur);

    return () => {
      window.clearTimeout(timer);
    };
  }, [text, shown]);

  useLayoutEffect(() => {
    const span = el.current;
    if (!span?.classList.contains("is-exit")) return;
    span.classList.remove("is-exit");
    span.classList.add("is-enter-start");
    void span.offsetHeight;
    span.classList.remove("is-enter-start");
  }, [shown]);

  return (
    <span ref={el} className="t-text-swap">
      {shown}
    </span>
  );
}

const scenes = [HouseScene, NightScene, MaisonScene, BloomScene];
const firstHold = 2600;
const hold = 5200;

export function ShowcaseHero({
  version,
  tests,
}: {
  version: string;
  tests: number;
}) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [resting, setResting] = useState(false);
  const [started, setStarted] = useState(false);
  const look = looks[at];
  const hero = useRef<HTMLElement>(null);

  // The change of look is a wipe: the new look opens as a circle from the
  // button that asked for it. Where the browser has no view transitions, or
  // motion is reduced, the tokens morph or swap instead.
  const go = (index: number) => {
    const section = hero.current;
    const from = section?.querySelectorAll<HTMLElement>(
      ".proto-look[aria-pressed]",
    )[index];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!section || !from || still || !("startViewTransition" in document)) {
      setAt(index);

      return;
    }
    const box = section.getBoundingClientRect();
    const spot = from.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty(
      "--wipe-x",
      `${String(spot.left + spot.width / 2 - box.left)}px`,
    );
    root.style.setProperty(
      "--wipe-y",
      `${String(spot.top + spot.height / 2 - box.top)}px`,
    );
    section.dataset.wiping = "";
    const wipe = document.startViewTransition(() => {
      flushSync(() => {
        setAt(index);
      });
    });
    void wipe.finished.finally(() => {
      delete section.dataset.wiping;
    });
  };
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
      go(next);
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

  // transitions.dev 16, tabs sliding: the pill is measured onto the look on
  // show. The first placement is written without a transition.
  const group = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);

  useLayoutEffect(() => {
    const move = () => {
      const tab = group.current?.querySelector<HTMLElement>(
        '[aria-pressed="true"]',
      );
      const mark = pill.current;
      if (!tab || !mark) return;
      const write = () => {
        mark.style.transform = `translate(${String(tab.offsetLeft)}px, ${String(tab.offsetTop)}px)`;
        mark.style.width = `${String(tab.offsetWidth)}px`;
        mark.style.height = `${String(tab.offsetHeight)}px`;
      };
      if (placed.current) {
        write();

        return;
      }
      mark.style.transition = "none";
      write();
      void mark.offsetWidth;
      mark.style.transition = "";
      placed.current = true;
    };
    move();
    const watch = new ResizeObserver(move);
    if (group.current) watch.observe(group.current);

    return () => {
      watch.disconnect();
    };
  }, [at]);

  const stop = () => {
    setPlaying(false);
  };

  return (
    <section
      ref={hero}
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
          className="proto-rise text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em]"
        >
          <span>Looks like you made it.</span>
        </h1>
        <p className="ws-definition proto-enter proto-enter--2">
          <b>bottega</b>, noun, Italian. A workshop where a master's pieces are
          made, and where apprentices learn by making them.
        </p>
        <p className="proto-enter proto-enter--2 max-w-[40rem] text-lg leading-relaxed font-medium text-timetable-grey md:text-xl">
          One package of React components. Change a few tokens and the look is
          yours. The keyboard and the accessibility are already done.
        </p>
        <div className="proto-enter proto-enter--3">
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
        </div>

        <div className="proto-enter proto-enter--4 lg:col-span-2">
          <div className="grid gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <p id="look-label" className="text-base font-extrabold">
                Same parts, four commissions
              </p>
              <div
                ref={group}
                role="group"
                aria-labelledby="look-label"
                className="relative flex flex-wrap items-center gap-2"
              >
                <span
                  ref={pill}
                  aria-hidden="true"
                  className="t-tabs-pill proto-pill"
                />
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
                      go(index);
                      stop();
                    }}
                  >
                    <span aria-hidden="true" className="ws-pot">
                      {Object.values(materialsOf(index)).map((colour) => (
                        <i key={colour} style={{ background: colour }} />
                      ))}
                    </span>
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
                  <SwapText text={playing ? "Pause" : "Play"} />
                </button>
              </div>
            </div>
            <p className="text-base font-medium text-timetable-grey xl:hidden">
              <SwapText
                text={`${look.made} ${look.tokens === 0 ? "No tokens changed." : "Only the theme changed."}`}
              />
            </p>

            <div className="grid items-start gap-x-8 gap-y-10 xl:grid-cols-[minmax(0,1fr)_17.5rem]">
              <div className="proto-enter-frame proto-scene-frame rounded-panel border-2 border-ink-edge bg-panel-white p-5 md:p-8">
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
              <JobTicket index={at} version={version} tests={tests} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
