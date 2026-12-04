"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import {
  loadSmoothMotion,
  prefersStillness,
  type SmoothMotion,
} from "@/shared/motion";

const smoothPages = new Set(["/"]);
const refreshAfterResizeSettles = 200;

function isOnThePage(target: EventTarget | null) {
  return (
    target instanceof Element &&
    target.closest("#smooth-content") !== null &&
    target.closest("dialog") === null
  );
}

function inPageTarget(event: MouseEvent) {
  const link =
    event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
      : null;

  return link ? document.getElementById(link.hash.slice(1)) : null;
}

function startSmoothing({ ScrollTrigger, ScrollSmoother }: SmoothMotion) {
  const smoother = ScrollSmoother.create({
    wrapper: "#smooth-wrapper",
    content: "#smooth-content",
    smooth: 1.4,
    smoothTouch: 0.2,
    onFocusIn: (_, event) => isOnThePage(event.target),
  });

  const followInPageLink = (event: MouseEvent) => {
    const target = inPageTarget(event);

    if (!target) return;

    event.preventDefault();
    smoother.scrollTo(target, true, "top 24px");
    target.focus({ preventScroll: true });
  };

  let pending: number | undefined;
  const resized = new ResizeObserver(() => {
    window.clearTimeout(pending);
    pending = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, refreshAfterResizeSettles);
  });
  const content = document.getElementById("smooth-content");

  document.addEventListener("click", followInPageLink);

  if (content) resized.observe(content);

  ScrollTrigger.refresh();

  return () => {
    document.removeEventListener("click", followInPageLink);
    resized.disconnect();
    window.clearTimeout(pending);
    smoother.kill();
  };
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!smoothPages.has(pathname) || prefersStillness()) return;

    let stopped = false;
    let stop = () => {};

    void loadSmoothMotion().then((motion) => {
      if (!stopped) stop = startSmoothing(motion);
    });

    return () => {
      stopped = true;
      stop();
    };
  }, [pathname]);

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  );
}
