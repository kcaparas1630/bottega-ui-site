import { sitePages } from "./pages";

const pagesInReadingOrder = sitePages.filter(
  (page) => page.group === "docs" || page.group === "components",
);

export function pageNeighbours(href: string) {
  const index = pagesInReadingOrder.findIndex((page) => page.href === href);

  return {
    previous: index > 0 ? pagesInReadingOrder[index - 1] : undefined,
    next: index === -1 ? undefined : pagesInReadingOrder[index + 1],
  };
}
