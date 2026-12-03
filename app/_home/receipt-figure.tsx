"use client";

import { useEffect, useRef } from "react";

/**
 * A receipt's number. The page is served with the real figure; when it scrolls
 * into view GSAP counts up to it once. It never moves under reduced motion
 * or on touch screens, where PRODUCT.md keeps scroll-driven motion off.
 */
export function ReceiptFigure({ figure }: { figure: number }) {
  const shown = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = shown.current;
    if (
      !element ||
      figure === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)")
        .matches
    ) {
      return;
    }

    let tween: { kill: () => void } | undefined;
    let cancelled = false;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        watcher.disconnect();
        void import("gsap").then(({ gsap }) => {
          if (cancelled) return;
          const count = { value: 0 };
          tween = gsap.to(count, {
            value: figure,
            duration: 1.1,
            ease: "expo.out",
            onUpdate: () => {
              element.textContent = String(Math.round(count.value));
            },
          });
        });
      },
      { threshold: 0.2 },
    );
    watcher.observe(element);

    return () => {
      cancelled = true;
      watcher.disconnect();
      tween?.kill();
      element.textContent = String(figure);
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
