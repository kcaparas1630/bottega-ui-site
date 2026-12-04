"use client";

import { useEffect } from "react";
import { loadMotion, prefersStillness } from "../_shared/motion";

/**
 * The About page's motion. Each `data-panel` is one screen of the story. As
 * it arrives, its `data-enter` content rises from a fifth of a screen below
 * and fades in, landing as the panel fills the screen. The panel then holds
 * still and is read: the words
 * of each `data-read="<colour>"` sentence start in that colour and turn to
 * the sentence's own colour one by one, and a `data-line` inside it is drawn
 * from left to right, all in the order they appear.
 *
 * A panel holds still by being taller than the screen around a sticky child,
 * so the longer the text, the longer it holds. Screens are sized to the
 * largest the browser's window gets, so one still fills the screen when a
 * phone's address bar slides away. A panel whose content does not
 * fit one screen is not held; it is read as it climbs instead.
 *
 * A `data-count` number counts up from 0 once, on a timer, when its panel
 * arrives. A `data-example` picture stays hidden while its panel is read
 * and plays once, on a timer, when the last word is lit. Neither follows the
 * scroll.
 *
 * Nothing runs backwards: scrolling back up leaves content in place, words
 * lit and the line drawn. It renders nothing. Without JavaScript, or under reduced motion,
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
      const probe = document.createElement("div");
      probe.style.cssText =
        "position:fixed;top:0;width:0;height:100svh;visibility:hidden";
      document.body.append(probe);
      const smallestScreen = probe.offsetHeight;
      probe.remove();
      const counted: { figure: HTMLElement; value: number }[] = [];
      const armed: HTMLElement[] = [];
      /** Plays a paused animation as far as the scroll has ever reached. */
      const follow = (
        animation: gsap.core.Animation,
        trigger: HTMLElement,
        start: string,
        end: string,
      ) => {
        let furthest = 0;
        ScrollTrigger.create({
          trigger,
          start,
          end,
          onUpdate: (self) => {
            if (self.progress <= furthest) return;
            furthest = self.progress;
            gsap.to(animation, {
              progress: furthest,
              duration: 0.5,
              ease: "power2.out",
              overwrite: true,
            });
          },
        });
      };
      const context = gsap.context(() => {
        for (const panel of gsap.utils.toArray<HTMLElement>("[data-panel]")) {
          const screen = panel.firstElementChild;
          if (!(screen instanceof HTMLElement)) continue;

          // Whether the content fits the screen at its smallest, with the
          // browser's bars showing. Measured before anything is moved.
          screen.style.minHeight = "0";
          const fits = screen.offsetHeight <= smallestScreen + 1;
          screen.style.minHeight = "";

          const entering = screen.querySelectorAll<HTMLElement>("[data-enter]");
          if (entering.length > 0) {
            follow(
              gsap
                .timeline({ paused: true })
                .fromTo(
                  entering,
                  { y: () => window.innerHeight * 0.2 },
                  { y: 0, duration: 1, ease: "none" },
                )
                .fromTo(
                  entering,
                  { autoAlpha: 0 },
                  { autoAlpha: 1, duration: 0.6, ease: "none" },
                  0,
                ),
              panel,
              "top 75%",
              "top top",
            );
          }

          // Pictures wait in their starting state. Each plays once, on its
          // own clock, when the panel's sentences have been read.
          const examples = [
            ...screen.querySelectorAll<HTMLElement>("[data-example]"),
          ];
          for (const example of examples) example.dataset.armed = "";
          armed.push(...examples);

          for (const figure of screen.querySelectorAll<HTMLElement>(
            "[data-count]",
          )) {
            const value = Number(figure.textContent);
            if (!(value > 0)) continue;
            counted.push({ figure, value });
            figure.textContent = "0";
            const count = { value: 0 };
            ScrollTrigger.create({
              trigger: panel,
              start: "top 25%",
              once: true,
              onEnter: () => {
                gsap.to(count, {
                  value,
                  duration: 0.6,
                  ease: "power2.out",
                  onUpdate: () => {
                    figure.textContent = String(Math.round(count.value));
                  },
                });
              },
            });
          }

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
            // Each word takes three words' worth of scroll to turn, so a few
            // are always part-way and the light moves as a soft wave.
            reading.to(split.words, {
              color: lit,
              duration: 0.6,
              stagger: 0.2,
              ease: "none",
            });
            words += split.words.length;
          }
          if (words === 0) continue;
          if (examples.length > 0) {
            reading.call(() => {
              for (const example of examples) example.dataset.play = "";
            });
          }
          // A rest on the finished sentence before the panel lets go, long
          // enough for a picture to play.
          reading.to(
            {},
            {
              duration: reading.duration() * (examples.length > 0 ? 0.5 : 0.18),
            },
          );

          if (fits) {
            const hold =
              // About two thirds of a slow read, so the page keeps moving.
              Math.min(190, Math.max(60, words * 4.2)) +
              (examples.length > 0 ? 30 : 0);
            panel.style.height = `calc(100lvh + ${String(hold)}lvh)`;
            held.push(panel);
          }

          follow(reading, panel, fits ? "top top" : "top 35%", "bottom bottom");
        }
        ScrollTrigger.refresh();
      });
      revert = () => {
        context.revert();
        for (const panel of held) panel.style.height = "";
        for (const { figure, value } of counted) {
          figure.textContent = String(value);
        }
        for (const example of armed) {
          delete example.dataset.armed;
          delete example.dataset.play;
        }
      };
    });

    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return null;
}
