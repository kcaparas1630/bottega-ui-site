"use client";

import type { ScrollMotion } from "./load-motion";

export function countUpOnce(
  { gsap, ScrollTrigger }: ScrollMotion,
  figure: HTMLElement,
  trigger: HTMLElement,
  start: string,
) {
  const target = Number(figure.textContent);

  if (!(target > 0)) return;

  const count = { value: 0 };
  figure.textContent = "0";

  ScrollTrigger.create({
    trigger,
    start,
    once: true,
    onEnter: () => {
      gsap.to(count, {
        value: target,
        duration: 0.6,
        ease: "power2.out",
        onUpdate: () => {
          figure.textContent = String(Math.round(count.value));
        },
      });
    },
  });

  return () => {
    figure.textContent = String(target);
  };
}
