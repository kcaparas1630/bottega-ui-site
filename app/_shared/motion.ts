"use client";

/** Whether the visitor has asked for reduced motion; GSAP never loads then. */
export function prefersStillness() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

let loading:
  | Promise<{
      gsap: typeof import("gsap").gsap;
      ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
      ScrollSmoother: typeof import("gsap/ScrollSmoother").ScrollSmoother;
      SplitText: typeof import("gsap/SplitText").SplitText;
    }>
  | undefined;

/**
 * GSAP and the plugins the site uses, fetched once on first call and
 * registered. Nothing imports GSAP up front, so pages that never move never
 * load it.
 */
export function loadMotion() {
  loading ??= Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
    import("gsap/ScrollSmoother"),
    import("gsap/SplitText"),
  ]).then(
    ([{ gsap }, { ScrollTrigger }, { ScrollSmoother }, { SplitText }]) => {
      gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);
      return { gsap, ScrollTrigger, ScrollSmoother, SplitText };
    },
  );
  return loading;
}
