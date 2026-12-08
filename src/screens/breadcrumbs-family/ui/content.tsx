import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { BreadcrumbsStates } from "./breadcrumbs-specimens";

const usage = `import { Breadcrumb, Breadcrumbs } from "bottega-ui";
import Link from "next/link";

export function DeliveryAddressTrail() {
  return (
    <Breadcrumbs>
      <Breadcrumb href="/">Home</Breadcrumb>
      <Breadcrumb render={<Link href="/orders" />}>Orders</Breadcrumb>
      <Breadcrumb render={<Link href="/orders/2041" />}>
        Order #2041
      </Breadcrumb>
      <Breadcrumb current>Delivery address</Breadcrumb>
    </Breadcrumbs>
  );
}`;

export const breadcrumbsFamily: FamilyContent = {
  slug: "breadcrumbs",
  intro: (
    <>
      <p>
        Breadcrumbs are the trail of links from your app&apos;s first page down
        to the page a person is on, such as Home, Orders, Order #2041, Delivery
        address. Each one is a Breadcrumb; the last is the current page and is
        not a link.
      </p>
      <p>
        Below 40rem of their own width only the way back shows: an arrow and the
        parent page, the breadcrumb just before the current one. They follow the
        width of the space they are placed in, not the screen&apos;s.
      </p>
    </>
  ),
  tryIt: (
    <>
      Point at and Tab through the links below. Each one leads to a page of this
      site. The wide breadcrumbs fold to the way back when the window is narrow.
    </>
  ),
  states: <BreadcrumbsStates />,
  usage: {
    prose: (
      <>
        <p>
          Give each breadcrumb an <Code>href</Code>, or pass your router&apos;s
          link as <Code>render</Code>; it keeps the same underline. Mark the
          last one <Code>current</Code>, which takes neither.
        </p>
        <p>
          Breadcrumbs are a navigation landmark named Breadcrumb holding an
          ordered list. Give them a <Code>name</Code> when a page has more than
          one. The slashes between them are never read out.
        </p>
      </>
    ),
    code: usage,
    label: "Using Breadcrumbs and Breadcrumb",
  },
  props: [
    {
      component: "Breadcrumbs",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "The breadcrumbs, in order from the first page.",
        },
        {
          name: "name",
          type: "string",
          description:
            "Names the landmark for a screen reader. Breadcrumb when not given.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the landmark.",
        },
        {
          name: "classNames",
          type: "{ root, list }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
    {
      component: "Breadcrumb",
      note: (
        <>
          A breadcrumb takes <Code>href</Code>, <Code>render</Code> or both,
          unless it is <Code>current</Code>.
        </>
      ),
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "The page's name.",
        },
        {
          name: "href",
          type: "string",
          description: "Where the link goes.",
        },
        {
          name: "render",
          type: "ReactElement",
          description:
            "Your own link to draw the breadcrumb with, such as a router's link with its href.",
        },
        {
          name: "current",
          type: "true",
          description:
            "Marks the current page: plain text at weight 800, not a link.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the breadcrumb as a whole.",
        },
        {
          name: "classNames",
          type: "{ breadcrumb, separator, link, current }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      {
        keys: ["Tab"],
        does: "Moves through the links in order and passes over the current page. Below 40rem of their own width, only the link to the parent page is reached.",
      },
    ],
  },
};
