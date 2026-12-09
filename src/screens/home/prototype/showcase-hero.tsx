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
import { setJob } from "./job";
import { Paints, Stamp, clientOf, faces, pieces } from "./job-ticket";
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
    const from = section?.querySelectorAll<HTMLElement>(".ws-check")[index];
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

  useEffect(() => {
    setJob(at);
  }, [at]);

  const radius = look.theme.border?.radius ?? 4;

  const stop = () => {
    setPlaying(false);
  };

  return (
    <section
      ref={hero}
      aria-labelledby="claim"
      data-look={look.key}
      style={look.variables}
      className={`proto-show ws-bench ${mono.variable} ${serif.variable} ${round.variable} bg-stone-ground px-6 pt-8 pb-12 font-house text-sign-ink md:px-14 lg:grid lg:min-h-[calc(100svh-72px)] lg:content-center lg:py-8`}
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
      <span aria-hidden="true" className="ws-poster">
        0{at + 1}
      </span>
      <div className="relative mx-auto grid w-full max-w-[92rem] items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="grid gap-5">
          <p className="ws-kicker proto-enter">
            Order form · bottega-ui v{version}
          </p>
          <h1
            id="claim"
            className="proto-rise text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em]"
          >
            <span>Looks like you made it.</span>
          </h1>
          <p className="proto-enter proto-enter--2 max-w-[34rem] text-lg leading-relaxed font-medium text-timetable-grey md:text-xl">
            One package of React components. Commission a look with a few tokens
            and it is yours. The keyboard and the accessibility are already
            done.
          </p>
          <div className="proto-enter proto-enter--3 grid gap-1">
            <InstallActions tone="stone" />
            <p className="text-sm font-bold text-timetable-grey">
              <a
                className="inline-flex min-h-11 items-center underline underline-offset-4"
                href="/llms.txt"
              >
                or hand llms.txt to your agent
              </a>
            </p>
          </div>
        </div>

        <div className="proto-enter proto-enter--4 min-w-0">
          <div className="ws-docket">
            <div className="ws-docket-head">
              <span>Job ticket</span>
              <span className="ws-no">No. 0{at + 1}</span>
              <button
                type="button"
                className="ws-play"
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
            <div className="ws-docket-body">
              <div
                role="group"
                aria-labelledby="look-label"
                className="ws-clients"
              >
                <p id="look-label" className="ws-label">
                  Client, tick one
                </p>
                {looks.map((option, index) => (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={index === at}
                    className="ws-check"
                    onClick={() => {
                      go(index);
                      stop();
                    }}
                  >
                    <span aria-hidden="true" className="ws-box" />
                    {clientOf(index)}
                  </button>
                ))}
              </div>
              <dl className="ws-fields">
                <div className="ws-field ws-field--wide">
                  <dt>Piece</dt>
                  <dd>
                    <SwapText text={pieces[look.key]} />
                  </dd>
                </div>
                <div className="ws-field">
                  <dt>Type</dt>
                  <dd>
                    <SwapText text={faces[look.key]} />
                  </dd>
                </div>
                <div className="ws-field">
                  <dt>Corners</dt>
                  <dd>{radius}px</dd>
                </div>
                <div className="ws-field">
                  <dt>Paint</dt>
                  <dd>
                    <Paints index={at} />
                  </dd>
                </div>
                <div className="ws-field">
                  <dt>By hand</dt>
                  <dd>Nothing</dd>
                </div>
              </dl>
              <Stamp
                key={look.key}
                className="ws-stamp--docket"
                word="PASS"
                ring={`INSPECTED IN A REAL BROWSER · ${String(tests)} TESTS ·`}
                small={`v${version}`}
                label={`Inspected: ${String(tests)} browser tests, version ${version}`}
              />
            </div>
          </div>
          <div className="proto-enter-frame proto-scene-frame ws-piece rounded-panel border-2 border-ink-edge bg-panel-white p-5 md:p-8">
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
