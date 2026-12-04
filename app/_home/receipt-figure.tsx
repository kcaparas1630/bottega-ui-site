"use client";

import { useEffect, useRef } from "react";
import { loadMotion, prefersStillness } from "../_shared/motion";
import { roll } from "../_shared/reel";

/**
 * A receipt's number. The page is served with the real figure. Once the page
 * runs, the number waits at 0 and, when it scrolls into view, each digit
 * rolls to its place once like a counter's drum and lands with a small
 * spring. It does not follow the scroll and never rolls again. Under reduced
 * motion it never moves.
 */
export function ReceiptFigure({ figure }: { figure: number }) {
  const shown = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = shown.current;
    if (!element || figure === 0 || prefersStillness()) return;

    let cancelled = false;
    let revert = () => {};
    let stop = () => {};
    void loadMotion().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      const context = gsap.context(() => {
        element.textContent = "0";
        ScrollTrigger.create({
          trigger: element,
          start: "clamp(top 85%)",
          once: true,
          onEnter: () => {
            // The drum is as tall as the figure's own line, so nothing shifts.
            element.style.setProperty("--reel-cell", "0.85em");
            element.classList.add("t-reel");
            stop = roll(element, 0, figure);
          },
        });
      });
      revert = () => {
        context.revert();
        stop();
        element.classList.remove("t-reel");
        element.style.removeProperty("--reel-cell");
        element.textContent = String(figure);
      };
    });

    return () => {
      cancelled = true;
      revert();
    };
  }, [figure]);

  return (
    <>
      <span ref={shown} aria-hidden="true">
        {figure}
      </span>
      <span className="sr-only">{figure}</span>
    </>
  );
}
