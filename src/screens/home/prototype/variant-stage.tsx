"use client";

// PROTOTYPE round 2, throw away. Variant G, "Stage": one ink stage pins to
// the screen while you scroll through the four pillars. The four words
// stay stacked at billboard scale; the one you are on turns yellow and the
// window beside it swaps to that pillar's live component.
import { useEffect, useRef, useState } from "react";
import { LiveDemo } from "../ui/live-demo";
import { pillars } from "./pillars";

const demos = [
  { name: "states", slot: "min-h-[15rem]" },
  { name: "autoMotion", slot: "min-h-[8rem]" },
  { name: "keys", slot: "min-h-[12rem]" },
  { name: "error", slot: "min-h-[13rem]" },
] as const;

const words = ["Style.", "Motion.", "Keyboard.", "Accessibility."];

export function VariantStage() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const stage = useRef<HTMLElement>(null);

  // The site's smooth scrolling moves the page with a transform, which
  // switches CSS sticky off, so the stage is held in place by hand.
  useEffect(() => {
    let frame = 0;
    const hold = () => {
      const el = track.current;
      if (el && stage.current && el.offsetParent !== null) {
        const box = el.getBoundingClientRect();
        const travel = box.height - window.innerHeight;
        const offset = Math.min(travel, Math.max(0, -box.top));
        stage.current.style.transform = `translateY(${String(offset)}px)`;
        const progress = travel > 0 ? offset / travel : 0;
        setActive(
          Math.min(pillars.length - 1, Math.floor(progress * pillars.length)),
        );
      }
      frame = requestAnimationFrame(hold);
    };
    frame = requestAnimationFrame(hold);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={track} className="relative h-[420svh] bg-sign-ink">
      <section
        ref={stage}
        className="grid will-change-transform h-[100svh] content-center gap-8 overflow-hidden px-6 text-panel-white md:px-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16"
      >
        <ol className="grid gap-1 lg:gap-2">
          {words.map((word, index) => (
            <li
              key={word}
              aria-current={index === active ? "step" : undefined}
              className={`proto-stage-word text-[clamp(2.5rem,8.2vw,8rem)] leading-[0.9] font-extrabold tracking-[-0.05em] ${index === active ? "text-line-yellow" : "text-panel-white/20"}`}
            >
              {word}
            </li>
          ))}
        </ol>

        <div className="grid">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.key}
              data-active={index === active ? "" : undefined}
              inert={index !== active}
              className="proto-stage-panel col-start-1 row-start-1 grid content-start gap-6"
            >
              <div className="rounded-[10px] border-2 border-sign-ink bg-panel-white p-6 text-sign-ink md:p-10">
                <div className="proto-zoom-md">
                  <LiveDemo
                    name={demos[index].name}
                    className={demos[index].slot}
                  />
                </div>
              </div>
              <p className="max-w-md text-lg leading-relaxed font-bold">
                {pillar.line}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
