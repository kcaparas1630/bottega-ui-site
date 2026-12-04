const pagesWithPagesOfTheirOwnBelow = new Set(["/", "/docs"]);

export function isCurrentSection(href: string, pathname: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isCurrentPage(href: string, pathname: string) {
  if (pagesWithPagesOfTheirOwnBelow.has(href)) return pathname === href;

  return isCurrentSection(href, pathname);
}
