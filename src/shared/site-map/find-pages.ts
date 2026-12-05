import { type Page, sitePages } from "./pages";

function isCapital(letter: string) {
  return letter !== letter.toLowerCase();
}

function partsOfJoinedName(name: string) {
  const parts: string[] = [];

  for (const letter of name) {
    const last = parts.at(-1);

    if (last === undefined || isCapital(letter)) parts.push(letter);
    else parts[parts.length - 1] = last + letter;
  }

  return parts;
}

function anyStartsWith(words: readonly string[], wanted: string) {
  return words.some((word) => word.toLowerCase().startsWith(wanted));
}

function nameMatches(page: Page, wanted: string) {
  return anyStartsWith(page.label.split(" "), wanted);
}

function searchWordsMatch(page: Page, wanted: string) {
  const words = page.searchWords.flatMap((name) => [
    name,
    ...partsOfJoinedName(name),
  ]);

  return anyStartsWith(words, wanted);
}

export function findPages(query: string) {
  const wanted = query.trim().toLowerCase();
  const named = sitePages.filter((page) => nameMatches(page, wanted));
  const documented = sitePages.filter(
    (page) => !nameMatches(page, wanted) && searchWordsMatch(page, wanted),
  );

  return [...named, ...documented];
}
