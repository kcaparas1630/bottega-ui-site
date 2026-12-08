import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { PagerStates } from "./pager-specimens";

const usage = `import { Pager } from "bottega-ui";
import Link from "next/link";

export function ChapterPager() {
  return (
    <Pager
      previous={{ title: "Getting started", render: <Link href="/start" /> }}
      next={{ title: "Button", render: <Link href="/button" /> }}
    />
  );
}`;

export const pagerFamily: FamilyContent = {
  slug: "pager",
  intro: (
    <>
      <p>
        A pager holds the links to the previous and next pages at the foot of a
        page, such as the chapters of a guide. Each link shows its direction and
        the title of the page it leads to.
      </p>
      <p>
        It moves between whole pages in a set order. It has no page numbers, so
        it does not page through the results of a search.
      </p>
    </>
  ),
  tryIt: (
    <>
      Point at, Tab to and press any link below. Each one leads to that page of
      this site.
    </>
  ),
  states: <PagerStates />,
  usage: {
    prose: (
      <>
        <p>
          A page is a <Code>title</Code> with an <Code>href</Code>, or with a{" "}
          <Code>render</Code> holding your router&apos;s own link, which carries
          the address. Leave <Code>previous</Code> out on the first page and{" "}
          <Code>next</Code> out on the last. With neither, it renders nothing.
        </p>
        <p>
          It is a navigation landmark named &ldquo;Previous and next
          pages&rdquo;, and its links are marked{" "}
          <Code>rel=&quot;prev&quot;</Code> and{" "}
          <Code>rel=&quot;next&quot;</Code>. Give it a <Code>name</Code> when
          the page has another landmark with that name, and translate the
          direction words with <Code>previousName</Code> and{" "}
          <Code>nextName</Code>.
        </p>
      </>
    ),
    code: usage,
    label: "Using Pager",
  },
  props: [
    {
      component: "Pager",
      props: [
        {
          name: "previous",
          type: "{ title, href } | { title, render }",
          description:
            "The previous page. Its title is a string; render is your router's link, such as a Next.js Link. Left out, no previous link is drawn.",
        },
        {
          name: "next",
          type: "{ title, href } | { title, render }",
          description:
            "The next page, in the same shape. Left out, no next link is drawn.",
        },
        {
          name: "name",
          type: "string",
          description:
            "Names the landmark. “Previous and next pages” when left out.",
        },
        {
          name: "previousName",
          type: "string",
          description:
            "The direction word on the previous link. “Previous” when left out.",
        },
        {
          name: "nextName",
          type: "string",
          description:
            "The direction word on the next link. “Next” when left out.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the landmark.",
        },
        {
          name: "classNames",
          type: "{ root, links, previous, next, direction, title }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab"],
        does: "Moves to the previous link, then to the next link.",
      },
      { keys: ["Enter"], does: "Follows the focused link." },
    ],
  },
};
