"use client";

import { loadSplitMotion, type SplitMotion, useMotion } from "@/shared/motion";

function liftHeroCopyAway({ gsap }: SplitMotion) {
  const copy = document.querySelector("[data-hero-copy]");

  if (!copy) return;

  gsap.to(copy, {
    y: -64,
    opacity: 0.3,
    ease: "none",
    scrollTrigger: {
      trigger: copy,
      start: "top top",
      end: "bottom top",
      scrub: 0.6,
    },
  });
}

function settleItemsAsTheyArrive({ gsap, ScrollTrigger }: SplitMotion) {
  const items = gsap.utils.toArray<HTMLElement>("[data-reveal-item]");
  gsap.set(items, { opacity: 0.4, y: 24 });

  ScrollTrigger.batch(items, {
    start: "top 88%",
    once: true,
    onEnter: (entering) => {
      gsap.to(entering, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "expo.out",
        stagger: 0.08,
        overwrite: true,
      });
    },
  });
}

function sweepReceiptsOpen({ gsap }: SplitMotion) {
  const sweep = document.querySelector("[data-sweep]");

  if (!sweep) return;

  gsap.fromTo(
    sweep,
    { clipPath: "inset(10% 5% 0% 5% round 32px)" },
    {
      clipPath: "inset(0% 0% 0% 0% round 0px)",
      ease: "none",
      scrollTrigger: {
        trigger: sweep,
        start: "top bottom",
        end: "top 25%",
        scrub: 0.6,
      },
    },
  );
}

function riseClosingLines({ gsap, SplitText }: SplitMotion) {
  const closing = document.querySelector<HTMLElement>("[data-split-lines]");

  if (!closing) return;

  SplitText.create(closing, {
    type: "lines",
    mask: "lines",
    aria: "auto",
    autoSplit: true,
    onSplit: (split) => {
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 0.6,
        ease: "expo.out",
        stagger: 0.08,
        onComplete: () => {
          split.revert();
        },
        scrollTrigger: { trigger: closing, start: "top 85%", once: true },
      });
    },
  });
}

export function HomeMotion() {
  useMotion(loadSplitMotion, (motion) => {
    liftHeroCopyAway(motion);
    settleItemsAsTheyArrive(motion);
    sweepReceiptsOpen(motion);
    riseClosingLines(motion);
    motion.ScrollTrigger.refresh();

    return undefined;
  });

  return null;
}
