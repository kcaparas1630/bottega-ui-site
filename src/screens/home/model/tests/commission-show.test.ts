import { holdBefore, nextInShow } from "../commission-show";

test("the show plays through every commission once and stops on the house", () => {
  expect(nextInShow(0, 4)).toEqual({ at: 1, finished: false });
  expect(nextInShow(2, 4)).toEqual({ at: 3, finished: false });
  expect(nextInShow(3, 4)).toEqual({ at: 0, finished: true });
});

test("the first commission is held for less time than the ones after it", () => {
  expect(holdBefore(false)).toBeLessThan(holdBefore(true));
});
