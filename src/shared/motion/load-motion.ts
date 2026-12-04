"use client";

async function loadScrolling() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);
  gsap.registerPlugin(ScrollTrigger);

  return { gsap, ScrollTrigger };
}

export type ScrollMotion = Awaited<ReturnType<typeof loadScrolling>>;

let scrolling: Promise<ScrollMotion> | undefined;

export function loadScrollMotion() {
  scrolling ??= loadScrolling();

  return scrolling;
}

export async function loadSplitMotion() {
  const [motion, { SplitText }] = await Promise.all([
    loadScrollMotion(),
    import("gsap/SplitText"),
  ]);
  motion.gsap.registerPlugin(SplitText);

  return { ...motion, SplitText };
}

export type SplitMotion = Awaited<ReturnType<typeof loadSplitMotion>>;

export async function loadSmoothMotion() {
  const [motion, { ScrollSmoother }] = await Promise.all([
    loadScrollMotion(),
    import("gsap/ScrollSmoother"),
  ]);
  motion.gsap.registerPlugin(ScrollSmoother);

  return { ...motion, ScrollSmoother };
}

export type SmoothMotion = Awaited<ReturnType<typeof loadSmoothMotion>>;
