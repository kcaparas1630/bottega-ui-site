import { pageNeighbours } from "..";

const labelsAround = (href: string) => {
  const { previous, next } = pageNeighbours(href);

  return [previous?.label, next?.label];
};

test("starts the docs at Getting started, with nothing before it", () => {
  expect(labelsAround("/docs")).toEqual([undefined, "Button"]);
});

test("leads from one family to the next in reading order", () => {
  expect(labelsAround("/docs/field")).toEqual(["Button", "Textarea"]);
});

test("ends the docs at the last family, with nothing after it", () => {
  expect(labelsAround("/docs/code-block")).toEqual(["Table", undefined]);
});
