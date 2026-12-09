const firstHold = 2600;
const laterHold = 5200;

export function holdBefore(started: boolean) {
  return started ? laterHold : firstHold;
}

export function nextInShow(at: number, count: number) {
  const next = (at + 1) % count;

  return { at: next, finished: next === 0 };
}
