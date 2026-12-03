"use client";

import { useEffect, useRef } from "react";
import { loadMotion, prefersStillness } from "../_shared/motion";

/**
 * A receipt's number. The page is served with the real figure. Once the page
 * runs, the number waits at 0; from when it is a fifth of the way into the
 * screen it counts up with the scroll, fast at first and slowing as it lands
 * on the figure. It never counts back down. Under reduced motion it never
 * moves.
 */
export function ReceiptFigure({ figure }: { figure: number }) {
  const shown = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = shown.current;
    if (!element || figure === 0 || prefersStillness()) return;

    let cancelled = false;
    let revert = () => {};
    void loadMotion().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      const context = gsap.context(() => {
        const count = { value: 0 };
        const landing = gsap.parseEase("power3.out");
        let furthest = 0;
        element.textContent = "0";
        ScrollTrigger.create({
          trigger: element,
          start: "clamp(top 80%)",
          end: "clamp(top 40%)",
          onUpdate: ({ progress }) => {
            // The count only climbs: scrolling back up leaves it where it got to.
            if (progress <= furthest) return;
            furthest = progress;
            gsap.to(count, {
              value: figure * landing(furthest),
              duration: 0.6,
              ease: "power2.out",
              overwrite: true,
              onUpdate: () => {
                element.textContent = String(Math.round(count.value));
              },
            });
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
