"use client";

import { loadSplitMotion, type SplitMotion, useMotion } from "@/shared/motion";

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

function riseSectionLines({ gsap, SplitText }: SplitMotion) {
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
    settleItemsAsTheyArrive(motion);
    riseSectionLines(motion);
    motion.ScrollTrigger.refresh();

    return undefined;
  });

  return null;
}
