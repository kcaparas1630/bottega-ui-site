"use client";

import { countUpOnce, type SplitMotion } from "@/shared/motion";

type Undo = () => void;

const enterFromBelow = 0.2;
const restAfterReading = 0.18;
const restAfterReadingWithExample = 0.5;
const extraHoldForExample = 30;
const wordsADrawnLineReadsAs = 8;

type PanelScene = {
  motion: SplitMotion;
  panel: HTMLElement;
  screen: HTMLElement;
};

type ScrollRange = { trigger: HTMLElement; start: string; end: string };

function smallestScreenHeight() {
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:fixed;top:0;width:0;height:100svh;visibility:hidden";
  document.body.append(probe);
  const height = probe.offsetHeight;
  probe.remove();

  return height;
}

function fitsOneScreen(screen: HTMLElement, smallestScreen: number) {
  screen.style.minHeight = "0";
  const fits = screen.offsetHeight <= smallestScreen + 1;
  screen.style.minHeight = "";

  return fits;
}

function holdFor(words: number, hasExample: boolean) {
  const readingHold = Math.min(190, Math.max(60, words * 4.2));

  return readingHold + (hasExample ? extraHoldForExample : 0);
}

function playAsFarAsScrolled(
  { gsap, ScrollTrigger }: SplitMotion,
  animation: gsap.core.Animation,
  { trigger, start, end }: ScrollRange,
) {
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
}

function riseAsThePanelArrives({ motion, panel, screen }: PanelScene) {
  const entering = screen.querySelectorAll<HTMLElement>("[data-enter]");

  if (entering.length === 0) return;

  const rise = motion.gsap
    .timeline({ paused: true })
    .fromTo(
      entering,
      { y: () => window.innerHeight * enterFromBelow },
      { y: 0, duration: 1, ease: "none" },
    )
    .fromTo(
      entering,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.6, ease: "none" },
      0,
    );

  playAsFarAsScrolled(motion, rise, {
    trigger: panel,
    start: "top 75%",
    end: "top top",
  });
}

function countFiguresOnArrival({ motion, panel, screen }: PanelScene) {
  const figures = screen.querySelectorAll<HTMLElement>("[data-count]");

  return [...figures].map((figure) =>
    countUpOnce(motion, figure, panel, "top 25%"),
  );
}

function armExamples(screen: HTMLElement) {
  const examples = [...screen.querySelectorAll<HTMLElement>("[data-example]")];

  for (const example of examples) example.dataset.armed = "";

  const play = () => {
    for (const example of examples) example.dataset.play = "";
  };

  const disarm = () => {
    for (const example of examples) {
      delete example.dataset.armed;
      delete example.dataset.play;
    }
  };

  return { hasExample: examples.length > 0, play, disarm };
}

function lightWordsAndDrawLines(
  { gsap, SplitText }: SplitMotion,
  screen: HTMLElement,
) {
  const reading = gsap.timeline({ paused: true });
  let words = 0;

  for (const part of screen.querySelectorAll<HTMLElement>(
    "[data-read], [data-line]",
  )) {
    const unlit = part.dataset.read;

    if (unlit === undefined) {
      reading.from(part, { scaleX: 0, duration: 1.6, ease: "none" });
      words += wordsADrawnLineReadsAs;
      continue;
    }

    const lit = getComputedStyle(part).color;
    const split = SplitText.create(part, { type: "words", aria: "none" });

    gsap.set(split.words, { color: unlit });
    reading.to(split.words, {
      color: lit,
      duration: 0.6,
      stagger: 0.2,
      ease: "none",
    });
    words += split.words.length;
  }

  return { reading, words };
}

function tellPanel(
  motion: SplitMotion,
  panel: HTMLElement,
  smallestScreen: number,
): Undo[] {
  const screen = panel.firstElementChild;

  if (!(screen instanceof HTMLElement)) return [];

  const scene = { motion, panel, screen };
  const fits = fitsOneScreen(screen, smallestScreen);

  riseAsThePanelArrives(scene);

  const undoCounts = countFiguresOnArrival(scene);
  const examples = armExamples(screen);
  const { reading, words } = lightWordsAndDrawLines(motion, screen);
  const undos = [
    ...undoCounts.filter((undo) => undo !== undefined),
    examples.disarm,
  ];

  if (words === 0) return undos;

  if (examples.hasExample) reading.call(examples.play);

  const rest = examples.hasExample
    ? restAfterReadingWithExample
    : restAfterReading;

  reading.to({}, { duration: reading.duration() * rest });

  if (fits) {
    panel.style.height = `calc(100lvh + ${String(holdFor(words, examples.hasExample))}lvh)`;
    undos.push(() => {
      panel.style.height = "";
    });
  }

  playAsFarAsScrolled(motion, reading, {
    trigger: panel,
    start: fits ? "top top" : "top 35%",
    end: "bottom bottom",
  });

  return undos;
}

export function tellTheStory(motion: SplitMotion): Undo {
  const smallestScreen = smallestScreenHeight();
  const panels = motion.gsap.utils.toArray<HTMLElement>("[data-panel]");
  const undos = panels.flatMap((panel) =>
    tellPanel(motion, panel, smallestScreen),
  );

  motion.ScrollTrigger.refresh();

  return () => {
    for (const undo of undos) undo();
  };
}
