"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { loadMotion, prefersStillness } from "./_shared/motion";

/**
 * Pages that scroll smoothly. Others keep native scrolling, because a smoothed
 * page is moved by a transform, which stops their sticky panels sticking.
 */
const smoothPages = new Set(["/"]);

/**
 * Wraps the whole site in the two elements ScrollSmoother needs, and turns
 * smooth scrolling on only on smooth pages and never under reduced motion.
 * In-page links still scroll to their target and move focus there.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!smoothPages.has(pathname) || prefersStillness()) return;

    let cancelled = false;
    let stop = () => {};
    void loadMotion().then(({ ScrollTrigger, ScrollSmoother }) => {
      if (cancelled) return;
      const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.4,
        smoothTouch: 0.2,
        // Bring focused elements into view only when they are on the page,
        // not in the menu, which sits above it.
        onFocusIn: (_, event) =>
          event.target instanceof Element &&
          event.target.closest("#smooth-content") !== null &&
          event.target.closest("dialog") === null,
      });

      const followInPageLink = (event: MouseEvent) => {
        const link =
          event.target instanceof Element
            ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
            : null;
        const target = link
          ? document.getElementById(link.hash.slice(1))
          : null;
        if (!target) return;
        event.preventDefault();
        smoother.scrollTo(target, true, "top 24px");
        target.focus({ preventScroll: true });
      };
      document.addEventListener("click", followInPageLink);

      // Demos and compositions load as they come near and change the height.
      let pending: number | undefined;
      const resized = new ResizeObserver(() => {
        window.clearTimeout(pending);
        pending = window.setTimeout(() => {
          ScrollTrigger.refresh();
        }, 200);
      });
      const content = document.getElementById("smooth-content");
      if (content) resized.observe(content);
      ScrollTrigger.refresh();

      stop = () => {
        document.removeEventListener("click", followInPageLink);
        resized.disconnect();
        window.clearTimeout(pending);
        smoother.kill();
      };
    });

    return () => {
      cancelled = true;
      stop();
    };
  }, [pathname]);

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  );
}
