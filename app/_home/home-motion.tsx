"use client";

import { useEffect } from "react";
import { loadMotion, prefersStillness } from "../_shared/motion";

/**
 * The home page's scroll choreography, attached to marks in the page's markup:
 *
 * - `data-hero-copy` lifts and fades as the hero scrolls away, while
 *   `data-hero-window` (the checkout) rises to meet it.
 * - `data-rise` (the hero's actions on phones) rises from below the screen.
 * - `data-reveal-item` settles up as it enters.
 *
 * Every entrance is scrubbed: it starts once the element is a fifth of the way
 * into the screen and moves with the scroll, backwards too.
 * - `data-slide="left" | "right"` (the promise demos) slides in from that
 *   side on wide screens, and up on phones.
 * - `data-sweep` (the receipts) opens out from an inset as it arrives.
 * - `data-split-lines` (the closing question) rises line by line.
 *
 * It renders nothing. Without JavaScript, or under reduced motion, every
 * element simply stays where the page put it.
 */
export function HomeMotion() {
  useEffect(() => {
    if (prefersStillness()) return;

    let cancelled = false;
    let revert = () => {};
    void loadMotion().then(({ gsap, ScrollTrigger, SplitText }) => {
      if (cancelled) return;
      const context = gsap.context(() => {
        const copy = document.querySelector("[data-hero-copy]");
        if (copy) {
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
        const checkout = document.querySelector("[data-hero-window]");
        if (checkout) {
          gsap.from(checkout, {
            y: 32,
            ease: "none",
            scrollTrigger: {
              trigger: checkout,
              start: "top bottom",
              end: "top 30%",
              scrub: 0.6,
            },
          });
        }

        // On phones the hero's actions sit below the checkout; they rise
        // from below the screen into place as the visitor scrolls to them.
        for (const rising of gsap.utils.toArray<HTMLElement>("[data-rise]")) {
          gsap.from(rising, {
            y: () => window.innerHeight * 0.6,
            opacity: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: rising,
              start: "top bottom",
              end: "top 60%",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        }

        // Each item follows the scroll: it starts once its top is a fifth of
        // the way up the screen and is in place by the middle.
        for (const item of gsap.utils.toArray<HTMLElement>(
          "[data-reveal-item]",
        )) {
          gsap.from(item, {
            y: 56,
            opacity: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "clamp(top 80%)",
              end: "clamp(top 50%)",
              scrub: 0.6,
            },
          });
        }

        const media = gsap.matchMedia();
        media.add(
          { wide: "(min-width: 1024px)", narrow: "(max-width: 1023px)" },
          (state) => {
            const wide = Boolean(state.conditions?.wide);
            for (const panel of gsap.utils.toArray<HTMLElement>(
              "[data-slide]",
            )) {
              const fromLeft = panel.dataset.slide === "left";
              gsap.from(panel, {
                x: wide ? (fromLeft ? -120 : 120) : 0,
                y: wide ? 0 : 64,
                opacity: 0,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: panel,
                  start: "clamp(top 80%)",
                  end: "clamp(top 45%)",
                  scrub: 0.6,
                },
              });
            }
          },
        );

        const sweep = document.querySelector("[data-sweep]");
        if (sweep) {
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

        const closing = document.querySelector<HTMLElement>(
          "[data-split-lines]",
        );
        if (closing) {
          SplitText.create(closing, {
            type: "lines",
            mask: "lines",
            aria: "auto",
            autoSplit: true,
            onSplit: (split) =>
              gsap.from(split.lines, {
                yPercent: 110,
                ease: "power2.out",
                stagger: 0.2,
                scrollTrigger: {
                  trigger: closing,
                  start: "clamp(top 80%)",
                  end: "clamp(top 45%)",
                  scrub: 0.6,
                },
              }),
          });
        }
      });
      ScrollTrigger.refresh();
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
