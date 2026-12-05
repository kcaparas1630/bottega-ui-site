"use client";

import { type RefObject, useEffect } from "react";

const nearAnEnd = 80;
const ignoredJitter = 4;

function isNearTopOrBottom(scrolled: number) {
  const bottom = document.documentElement.scrollHeight - window.innerHeight;

  return scrolled < nearAnEnd || scrolled > bottom - nearAnEnd;
}

export function useStepsAsideOnScrollDown(
  element: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const target = element.current;

    if (!target) return;

    let lastScrolled = window.scrollY;

    const follow = () => {
      const scrolled = window.scrollY;

      if (
        isNearTopOrBottom(scrolled) ||
        scrolled < lastScrolled - ignoredJitter
      ) {
        delete target.dataset.away;
      } else if (scrolled > lastScrolled + ignoredJitter) {
        target.dataset.away = "";
      }

      lastScrolled = scrolled;
    };

    window.addEventListener("scroll", follow, { passive: true });

    return () => {
      window.removeEventListener("scroll", follow);
    };
  }, [element]);
}
