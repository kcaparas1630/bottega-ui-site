"use client";

import { useEffect, useRef } from "react";
import { prefersStillness } from "../_shared/motion";
import { useNear } from "../_shared/use-near";

/**
 * A receipt's number. The page is served with the real figure. Once the page
 * runs, the number waits at 0, and when it is well into view GSAP races it up,
 * slowing as it lands on the figure. Under reduced motion it never moves.
 */
export function ReceiptFigure({
  figure,
  delay = 0,
}: {
  figure: number;
  /** Seconds to wait after coming into view, to stagger a row of figures. */
  delay?: number;
}) {
  const shown = useRef<HTMLSpanElement>(null);
  const inView = useNear(shown, "-20%");

  useEffect(() => {
    const element = shown.current;
    if (!element || figure === 0 || prefersStillness()) return;
    if (!inView) {
      element.textContent = "0";
      return;
    }

    let tween: { kill: () => void } | undefined;
    let cancelled = false;
    void import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      const count = { value: 0 };
      tween = gsap.to(count, {
        value: figure,
        delay,
        duration: 2.2,
        ease: "power4.out",
        onUpdate: () => {
          element.textContent = String(Math.round(count.value));
        },
      });
    });

    return () => {
      cancelled = true;
      tween?.kill();
      element.textContent = String(figure);
    };
  }, [inView, figure, delay, shown]);

  return (
    <>
      <span ref={shown} aria-hidden="true">
        {figure}
      </span>
      <span className="sr-only">{figure}</span>
    </>
  );
}
