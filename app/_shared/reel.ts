"use client";

/**
 * The spinning counter from transitions.dev, as a module. Each digit of a
 * number is a drum of 0 to 9 that rolls to its target: the digits above and
 * below the middle one sit behind it, smaller, fainter and blurrier, and the
 * target lands with a small anticipation and a spring past full size. Its
 * tunable values are the `--reel-*` properties in globals.css.
 */

const STEP = (50 * Math.PI) / 180; // drum angle between two digits
const ENTER_MS = 120; // rest to rolling
const FADE_END = 1.8; // steps from the middle where a digit is gone
const LAND_AT = 0.6; // steps from the middle where the target starts landing
const ARRIVE_AT = 0.29; // share of the spring where it reaches the middle
const CLEAR_MS = 200; // blur and neighbours clearing at the start of the spring

type Look = { angle: number; scale: number; back: number };
type Landing = { scale: number; lift: number; opacity: number; arrive: number };
type Column = {
  cells: HTMLElement[];
  digit: number;
  from: number;
  done: boolean;
  landAt?: number;
  landFrom?: Look;
};
type Tokens = ReturnType<typeof readTokens>;

function token(name: string, fallback: number) {
  const value = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue(name),
  );
  return Number.isNaN(value) ? fallback : value;
}

/** A length token in pixels, measured on the drum so it follows its font size. */
function length(element: HTMLElement, name: string, fallbackEm: number) {
  const probe = document.createElement("span");
  probe.style.cssText = `position:absolute;visibility:hidden;width:var(${name})`;
  element.append(probe);
  const pixels = probe.getBoundingClientRect().width;
  probe.remove();
  return (
    pixels ||
    fallbackEm * (parseFloat(getComputedStyle(element).fontSize) || 24)
  );
}

function bezier([x1, y1, x2, y2]: number[]) {
  const at = (a: number, b: number, t: number) =>
    3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let low = 0;
    let high = 1;
    let t = x;
    for (let pass = 0; pass < 20; pass++) {
      if (at(x1 ?? 0, x2 ?? 0, t) < x) low = t;
      else high = t;
      t = (low + high) / 2;
    }
    return at(y1 ?? 0, y2 ?? 1, t);
  };
}

function readTokens(element: HTMLElement) {
  const curve = /cubic-bezier\(([^)]+)\)/.exec(
    getComputedStyle(document.documentElement).getPropertyValue("--reel-ease"),
  );
  return {
    stepDur: token("--reel-step-dur", 130),
    stagger: token("--reel-stagger", 90),
    ease: bezier(
      curve?.[1] ? curve[1].split(",").map(parseFloat) : [0.35, -0.02, 0.43, 1],
    ),
    offset: length(element, "--reel-side-offset", 0.52),
    sideScale: token("--reel-side-scale", 0.7),
    sideBlur: length(element, "--reel-side-blur", 0.083),
    sideOpacity: token("--reel-side-opacity", 0.17),
    centerScale: token("--reel-center-scale", 0.9),
    centerBlur: length(element, "--reel-center-blur", 0.042),
    anticDur: token("--reel-antic-dur", 100),
    anticScale: token("--reel-antic-scale", 0.94),
    anticLift: length(element, "--reel-antic-lift", 0.125),
    landDur: token("--reel-land-dur", 740),
    landPeak: token("--reel-land-peak", 1.03),
  };
}

function smooth(x: number) {
  const clamped = Math.max(0, Math.min(1, x));
  return clamped * clamped * (3 - 2 * clamped);
}

/** A damped wave: starts at 1, crosses 0, swings negative (the bounce), ends at 0. */
function wave(s: number) {
  return s >= 1 ? 0 : Math.exp(-3 * s) * Math.cos(3 * Math.PI * s) * (1 - s);
}

const WAVE_TROUGH = (() => {
  let low = 0;
  for (let step = 1; step < 400; step++) low = Math.min(low, wave(step / 400));
  return -low;
})();

function buildColumns(element: HTMLElement, text: string) {
  element.replaceChildren();
  const columns: Column[] = [];
  for (const character of text) {
    if (character < "0" || character > "9") {
      const separator = document.createElement("span");
      separator.className = "t-reel-sep";
      separator.textContent = character;
      element.append(separator);
      continue;
    }
    const column = document.createElement("span");
    column.className = "t-reel-col";
    const sizer = document.createElement("span");
    sizer.className = "t-reel-sizer";
    sizer.textContent = "0";
    column.append(sizer);
    const cells: HTMLElement[] = [];
    for (let digit = 0; digit < 10; digit++) {
      const cell = document.createElement("span");
      cell.className = "t-reel-digit";
      cell.textContent = String(digit);
      column.append(cell);
      cells.push(cell);
    }
    element.append(column);
    columns.push({ cells, digit: Number(character), from: 0, done: false });
  }
  return columns;
}

function rest(column: Column, digit: number) {
  column.cells.forEach((cell, shown) => {
    cell.style.transform = "none";
    cell.style.filter = "none";
    cell.style.zIndex = "";
    cell.style.opacity = shown === digit ? "1" : "0";
  });
}

function look(distance: number, middle: number, tokens: Tokens): Look {
  const angle = Math.min(distance * STEP, Math.PI / 2);
  // 1 in the middle, 0 at one step away, below 0 further back.
  const face = (Math.cos(angle) - Math.cos(STEP)) / (1 - Math.cos(STEP));
  return {
    angle,
    scale: tokens.sideScale + (middle - tokens.sideScale) * face,
    back:
      distance <= 1
        ? 1 + (tokens.sideOpacity - 1) * distance
        : tokens.sideOpacity * (1 - (distance - 1) / (FADE_END - 1)),
  };
}

function place(
  column: Column,
  position: number,
  spread: number,
  middle: number,
  tokens: Tokens,
  landing: Landing | null,
) {
  const radius = tokens.offset / Math.sin(STEP);
  column.cells.forEach((cell, digit) => {
    let offset = (((digit - position) % 10) + 10) % 10;
    if (offset > 5) offset -= 10;
    const distance = Math.abs(offset);
    if (distance >= FADE_END) {
      cell.style.opacity = "0";
      return;
    }
    const seen = look(distance, middle, tokens);
    // Upcoming digits sit above the middle, so the drum turns downward.
    let y = (offset < 0 ? 1 : -1) * radius * Math.sin(seen.angle);
    const blur =
      (tokens.centerBlur +
        (tokens.sideBlur - tokens.centerBlur) * Math.min(distance, 1)) *
      spread;
    const away = Math.max(0, Math.min(1, (distance - 0.3) / 0.5));
    let opacity = seen.back * (1 - (1 - spread) * away);
    let scale = seen.scale;
    let layer = 100 - Math.round(distance * 10);
    if (landing && digit === column.digit) {
      y = y * landing.arrive + landing.lift;
      scale = landing.scale;
      opacity = landing.opacity;
      layer = 200;
    }
    cell.style.transform = `translateY(${y.toFixed(2)}px) scale(${scale.toFixed(4)})`;
    cell.style.filter = blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : "none";
    cell.style.opacity = opacity.toFixed(3);
    cell.style.zIndex = String(layer);
  });
}

/**
 * Rolls `element` from one whole number to another. The element becomes the
 * drums, so give it the `t-reel` class and keep the readable number
 * elsewhere for assistive technology. Returns a function that stops the roll.
 */
export function roll(element: HTMLElement, from: number, to: number) {
  const columns = buildColumns(element, String(to));
  const tokens = readTokens(element);
  // Each column starts on its digit of the old number, aligned from the right.
  const fromDigits = String(from)
    .padStart(columns.length, "0")
    .slice(-columns.length);
  columns.forEach((column, index) => {
    column.from = Number(fromDigits[index]);
    rest(column, column.from);
    if (column.from === column.digit) column.done = true;
  });

  const began = performance.now();
  let frame = 0;
  const tick = () => {
    const elapsed = performance.now() - began;
    let running = false;
    columns.forEach((column, index) => {
      if (column.done) return;
      const local = elapsed - index * tokens.stagger;
      if (local <= 0) {
        running = true;
        return;
      }
      const total = (column.digit - column.from + 10) % 10;
      // Time per number is fixed, so a longer roll takes longer.
      const position =
        column.from + total * tokens.ease(local / (total * tokens.stepDur));
      const enter = Math.min(1, local / ENTER_MS);
      if (
        column.landAt === undefined &&
        column.from + total - position < LAND_AT
      ) {
        column.landAt = elapsed;
      }
      const since = column.landAt === undefined ? -1 : elapsed - column.landAt;
      if (since >= tokens.anticDur + tokens.landDur) {
        rest(column, column.digit);
        column.done = true;
        return;
      }
      running = true;
      const middle = 1 + (tokens.centerScale - 1) * enter;
      let spread = enter;
      let landing: Landing | null = null;
      if (since >= 0) {
        // Start from how the target looks right now, so nothing jumps.
        column.landFrom ??= look(
          column.from + total - position,
          middle,
          tokens,
        );
        const arrive =
          1 - smooth(since / (tokens.anticDur + tokens.landDur * ARRIVE_AT));
        if (since < tokens.anticDur) {
          // Anticipation: eases to the smaller scale, pulling back against the roll.
          const pull = smooth(since / tokens.anticDur);
          landing = {
            scale:
              column.landFrom.scale +
              (tokens.anticScale - column.landFrom.scale) * pull,
            lift: -tokens.anticLift * pull,
            opacity: column.landFrom.back + (1 - column.landFrom.back) * pull,
            arrive,
          };
        } else {
          // Spring: snaps into the middle, past full size, then settles.
          const sprung = since - tokens.anticDur;
          const share = sprung / tokens.landDur;
          const swing = wave(share);
          landing = {
            scale:
              share < 1 / 6
                ? 1 + (tokens.anticScale - 1) * swing
                : 1 - ((tokens.landPeak - 1) * swing) / WAVE_TROUGH,
            lift: -tokens.anticLift * swing,
            opacity: 1,
            arrive,
          };
          spread = 1 - Math.min(1, sprung / CLEAR_MS);
        }
      }
      place(column, position, spread, middle, tokens, landing);
    });
    if (running) frame = requestAnimationFrame(tick);
  };
  tick();
  return () => {
    cancelAnimationFrame(frame);
  };
}
