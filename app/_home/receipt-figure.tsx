"use client";

import { useEffect, useRef } from "react";
import { loadMotion, prefersStillness } from "../_shared/motion";

/**
 * A receipt's number. The page is served with the real figure. Once the page
 * runs, the number waits at 0; from when it is a fifth of the way into the
 * screen it counts up with the scroll, fast at first and slowing as it lands
 * on the figure, and back down if the visitor scrolls back up. Under reduced
 * motion it never moves.
 */
export function ReceiptFigure({ figure }: { figure: number }) {
  const shown = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = shown.current;
    if (!element || figure === 0 || prefersStillness()) return;

    let cancelled = false;
    let revert = () => {};
    void loadMotion().then(({ gsap }) => {
      if (cancelled) return;
      const context = gsap.context(() => {
        const count = { value: 0 };
        element.textContent = "0";
        gsap.to(count, {
          value: figure,
          ease: "power3.out",
          onUpdate: () => {
            element.textContent = String(Math.round(count.value));
          },
          scrollTrigger: {
            trigger: element,
            start: "clamp(top 80%)",
            end: "clamp(top 40%)",
            scrub: 0.8,
          },
        });
      });
      revert = () => {
        context.revert();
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
