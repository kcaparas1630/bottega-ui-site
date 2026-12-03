"use client";

import { useEffect } from "react";
import { loadMotion, prefersStillness } from "../_shared/motion";

/**
 * The About page's motion, driven by the scroll and read from data attributes:
 *
 * - `data-read="<colour>"` is a sentence read along with the scroll. Its words
 *   start in the given colour and turn to the sentence's own colour one by
 *   one as it climbs the screen.
 * - `data-line` is the line itself, drawn from left to right as it arrives.
 *
 * Both only move forward: scrolling back up leaves words lit and the line
 * drawn. It renders nothing. Without JavaScript, or under reduced motion, the
 * sentences are lit and the line is drawn from the start.
 */
export function AboutMotion() {
  useEffect(() => {
    if (prefersStillness()) return;

    let cancelled = false;
    let revert = () => {};
    void loadMotion().then(({ gsap, ScrollTrigger, SplitText }) => {
      if (cancelled) return;
      const context = gsap.context(() => {
        /** Plays a paused tween as far as the scroll has ever reached. */
        const follow = (
          trigger: HTMLElement,
          start: string,
          end: string,
          tween: gsap.core.Animation,
        ) => {
          let furthest = 0;
          ScrollTrigger.create({
            trigger,
            start: `clamp(${start})`,
            end: `clamp(${end})`,
            onUpdate: (self) => {
              if (self.progress <= furthest) return;
              furthest = self.progress;
              gsap.to(tween, {
                progress: furthest,
                duration: 0.35,
                ease: "power1.out",
                overwrite: true,
              });
            },
          });
        };

        for (const sentence of gsap.utils.toArray<HTMLElement>("[data-read]")) {
          const unlit = sentence.dataset.read ?? "";
          const lit = getComputedStyle(sentence).color;
          const split = SplitText.create(sentence, {
            type: "words",
            aria: "none",
          });
          gsap.set(split.words, { color: unlit });
          follow(
            sentence,
            "top 80%",
            "bottom 55%",
            gsap.to(split.words, {
              color: lit,
              duration: 0.2,
              stagger: 0.2,
              ease: "none",
              paused: true,
            }),
          );
        }

        for (const line of gsap.utils.toArray<HTMLElement>("[data-line]")) {
          follow(
            line,
            "top 85%",
            "top 40%",
            gsap.from(line, { scaleX: 0, ease: "none", paused: true }),
          );
        }
      });
      revert = () => {
        context.revert();
      };
    });

    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return null;
}
