"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import "./swap-text.css";

function textSwapDuration() {
  const declared = getComputedStyle(document.documentElement).getPropertyValue(
    "--text-swap-dur",
  );

  return Number.parseFloat(declared);
}

function replayTransition(element: HTMLElement) {
  element.classList.add("is-enter-start");
  element.getBoundingClientRect();
  element.classList.remove("is-enter-start");
}

export function SwapText({ children }: { children: string }) {
  const label = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(children);

  useEffect(() => {
    const element = label.current;

    if (!element || children === shown) return;

    element.classList.add("is-exit");
    const arrive = window.setTimeout(() => {
      flushSync(() => {
        setShown(children);
      });
      element.classList.remove("is-exit");
      replayTransition(element);
    }, textSwapDuration());

    return () => {
      window.clearTimeout(arrive);
      element.classList.remove("is-exit");
    };
  }, [children, shown]);

  return (
    <span ref={label} className="t-text-swap">
      {shown}
    </span>
  );
}
