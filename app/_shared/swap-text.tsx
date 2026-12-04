"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { prefersStillness } from "./motion";

/**
 * A short label that changes in place, such as "Copy" to "Copied". The old
 * text leaves upwards with a slight blur and the new text arrives from below.
 * Under reduced motion the text simply changes. The styles are the
 * `t-text-swap` rules in globals.css.
 */
export function SwapText({ children }: { children: string }) {
  const label = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(children);

  useEffect(() => {
    const element = label.current;
    if (!element || children === shown) return;

    const still = prefersStillness();
    const leave = still
      ? 0
      : parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--text-swap-dur",
          ),
        ) || 150;
    if (!still) element.classList.add("is-exit");
    const swap = window.setTimeout(() => {
      flushSync(() => {
        setShown(children);
      });
      if (still) return;
      element.classList.remove("is-exit");
      element.classList.add("is-enter-start");
      // Read the layout so the next change is animated from this state.
      void element.offsetHeight;
      element.classList.remove("is-enter-start");
    }, leave);

    return () => {
      window.clearTimeout(swap);
      element.classList.remove("is-exit");
    };
  }, [children, shown]);

  return (
    <span ref={label} className="t-text-swap">
      {shown}
    </span>
  );
}
