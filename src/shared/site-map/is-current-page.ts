const pagesWithPagesOfTheirOwnBelow = new Set(["/", "/docs"]);

export function isCurrentPage(href: string, pathname: string) {
  if (pagesWithPagesOfTheirOwnBelow.has(href)) return pathname === href;

  return pathname === href || pathname.startsWith(`${href}/`);
}
