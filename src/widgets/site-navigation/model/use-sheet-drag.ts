"use client";

import { type PointerEvent, type RefObject, useRef } from "react";
import { shouldCloseSheet } from "./should-close-sheet";

type Drag = { startY: number; startedAt: number };

function moveSheet(sheet: HTMLElement, distance: number) {
  sheet.style.transition = "none";
  sheet.style.translate = `0 ${String(distance)}px`;
}

function letSheetGo(sheet: HTMLElement) {
  sheet.style.transition = "";
  sheet.style.translate = "";
}

export function useSheetDrag(
  sheet: RefObject<HTMLElement | null>,
  closeSheet: () => void,
) {
  const drag = useRef<Drag | null>(null);

  const distanceTo = (event: PointerEvent) =>
    Math.max(0, event.clientY - (drag.current?.startY ?? event.clientY));

  return {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      drag.current = { startY: event.clientY, startedAt: event.timeStamp };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove: (event: PointerEvent) => {
      if (drag.current && sheet.current) {
        moveSheet(sheet.current, distanceTo(event));
      }
    },
    onPointerUp: (event: PointerEvent) => {
      if (!drag.current) return;

      const closes = shouldCloseSheet({
        distance: distanceTo(event),
        milliseconds: event.timeStamp - drag.current.startedAt,
      });
      drag.current = null;

      if (sheet.current) letSheetGo(sheet.current);

      if (closes) closeSheet();
    },
    onPointerCancel: () => {
      drag.current = null;

      if (sheet.current) letSheetGo(sheet.current);
    },
  };
}
