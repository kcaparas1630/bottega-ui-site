"use client";

import { type RefObject, useEffect, useState } from "react";
import { type Heading, headingBeingRead, outlineOf } from "./outline";

const readingLineAtMost = 140;

function readHeadings(page: HTMLElement): Heading[] {
  const found = page.querySelectorAll<HTMLElement>(
    "h2[id], h3[id][data-component]",
  );

  return [...found].map((heading) => ({
    id: heading.id,
    label: heading.textContent,
    level: heading.tagName === "H2" ? 2 : 3,
  }));
}

function isScrolledToBottom() {
  const bottom = document.documentElement.scrollHeight - window.innerHeight;

  return window.scrollY >= bottom - 2;
}

export function usePageOutline(page: RefObject<HTMLElement | null>) {
  const [outline, setOutline] = useState<Heading[]>([]);
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const element = page.current;

    if (!element) return;

    const headings = readHeadings(element);
    let frame = 0;

    const follow = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const positions = headings.map((heading) => ({
          id: heading.id,
          top:
            document.getElementById(heading.id)?.getBoundingClientRect().top ??
            0,
        }));
        setOutline(outlineOf(headings));
        setCurrent(
          headingBeingRead(positions, {
            readingLine: Math.min(window.innerHeight / 3, readingLineAtMost),
            atBottom: isScrolledToBottom(),
          }),
        );
      });
    };

    follow();
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
    };
  }, [page]);

  return { outline, current };
}
