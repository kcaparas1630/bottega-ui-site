import { Children, Fragment, isValidElement, type ReactNode } from "react";
import { Code } from "./code";

type Rendered = { children?: ReactNode; href?: unknown };

function absolute(href: string, origin: string) {
  return href.startsWith("/") ? `${origin}${href}` : href;
}

function inlineOf(node: ReactNode, origin: string): string {
  if (typeof node === "string" || typeof node === "number") return String(node);

  if (Array.isArray(node)) {
    return node.map((child: ReactNode) => inlineOf(child, origin)).join("");
  }

  if (!isValidElement<Rendered>(node)) return "";

  const { type, props } = node;
  const text = inlineOf(props.children, origin);

  if (typeof props.href === "string") {
    return `[${text}](${absolute(props.href, origin)})`;
  }

  if (type === Code || type === "code") return `\`${text}\``;

  return text;
}

function isParagraph(node: ReactNode) {
  return isValidElement(node) && node.type === "p";
}

function childrenOf(node: ReactNode): ReactNode[] {
  if (Array.isArray(node)) return Children.toArray(node);

  if (isValidElement<Rendered>(node) && node.type === Fragment) {
    return childrenOf(node.props.children);
  }

  return [node];
}

export function markdownOf(node: ReactNode, origin = "") {
  const children = childrenOf(node);

  if (!children.some(isParagraph)) return inlineOf(node, origin).trim();

  return children
    .map((child) => inlineOf(child, origin))
    .map((block) => block.trim())
    .filter((block) => block !== "")
    .join("\n\n");
}

function cell(text: string) {
  return text.replaceAll("|", "\|");
}

export function markdownTable(
  headers: readonly string[],
  rows: readonly (readonly string[])[],
) {
  return [
    `| ${headers.join(" | ")} |`,
    `| ${headers.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(cell).join(" | ")} |`),
  ].join("\n");
}
