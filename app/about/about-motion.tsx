"use client";

import { useEffect } from "react";
import { loadMotion, prefersStillness } from "../_shared/motion";

/**
 * The About page's motion. Each `data-panel` is one screen of the story. It
 * rises into place with the scroll, holds still, and is then read: the words
 * of each `data-read="<colour>"` sentence start in that colour and turn to
 * the sentence's own colour one by one, and a `data-line` inside it is drawn
 * from left to right, all in the order they appear.
 *
 * A panel holds still by being taller than the screen around a sticky child,
 * so the longer the text, the longer it holds. A panel whose content does not
 * fit one screen is not held; it is read as it climbs instead.
 *
 * Reading only moves forward: scrolling back up leaves words lit and the line
 * drawn. It renders nothing. Without JavaScript, or under reduced motion,
 * every panel is one plain screen with its sentences lit and its line drawn.
 */
export function AboutMotion() {
  useEffect(() => {
    if (prefersStillness()) return;

    let cancelled = false;
    let revert = () => {};
    void loadMotion().then(({ gsap, ScrollTrigger, SplitText }) => {
      if (cancelled) return;
      const held: HTMLElement[] = [];
      const context = gsap.context(() => {
        for (const panel of gsap.utils.toArray<HTMLElement>("[data-panel]")) {
          const screen = panel.firstElementChild;
          if (!(screen instanceof HTMLElement)) continue;

          const reading = gsap.timeline({ paused: true });
          let words = 0;
          for (const part of screen.querySelectorAll<HTMLElement>(
            "[data-read], [data-line]",
          )) {
            if (part.dataset.read === undefined) {
              reading.from(part, { scaleX: 0, duration: 1.6, ease: "none" });
              words += 8;
              continue;
            }
            const lit = getComputedStyle(part).color;
            const split = SplitText.create(part, {
              type: "words",
              aria: "none",
            });
            gsap.set(split.words, { color: part.dataset.read });
            reading.to(split.words, {
              color: lit,
              duration: 0.2,
              stagger: 0.2,
              ease: "none",
            });
            words += split.words.length;
          }
          if (words === 0) continue;
          // A short rest on the finished sentence before the panel lets go.
          reading.to({}, { duration: reading.duration() * 0.18 });

          const fits = screen.scrollHeight <= window.innerHeight + 1;
          if (fits) {
            const hold = Math.min(220, Math.max(70, words * 5));
            panel.style.height = `calc(100svh + ${String(hold)}svh)`;
            held.push(panel);
          }

          let furthest = 0;
          ScrollTrigger.create({
            trigger: panel,
            start: fits ? "top top" : "top 35%",
            end: "bottom bottom",
            onUpdate: (self) => {
              if (self.progress <= furthest) return;
              furthest = self.progress;
              gsap.to(reading, {
                progress: furthest,
                duration: 0.35,
                ease: "power1.out",
                overwrite: true,
              });
            },
          });
        }
        ScrollTrigger.refresh();
      });
      revert = () => {
        context.revert();
        for (const panel of held) panel.style.height = "";
      };
    });

    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return null;
}
