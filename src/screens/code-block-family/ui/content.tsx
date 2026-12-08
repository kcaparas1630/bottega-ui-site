import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { CodeBlockStates } from "./code-block-specimens";

const usage = `import { CodeBlock } from "bottega-ui";
import { highlightCode } from "bottega-ui/highlight";

export async function ShippingRule({ code }: { code: string }) {
  const colouredLines = await highlightCode(code, "typescript");

  return (
    <CodeBlock
      code={code}
      language="typescript"
      colouredLines={colouredLines}
      lineNumbers
      highlightedLines={[2]}
    />
  );
}`;

const lineList = "number[]";

export const codeBlockFamily: FamilyContent = {
  slug: "code-block",
  intro: (
    <>
      <p>
        A code block shows code from your app under a header that names its
        language, with a Copy button. It can number its lines, mark a line as
        highlighted, and mark lines as added or removed with their counts in the
        header.
      </p>
      <p>
        Colour comes from the highlighter in <Code>bottega-ui/highlight</Code>,
        which needs Shiki installed. Without it the block draws the same code in
        ink.
      </p>
    </>
  ),
  tryIt: (
    <>
      Press Copy on any block below, or Tab to the code and scroll it with the
      arrow keys.
    </>
  ),
  states: <CodeBlockStates />,
  usage: {
    prose: (
      <>
        <p>
          Pass the code as <Code>code</Code> and its language as{" "}
          <Code>language</Code>. To colour it, install Shiki with{" "}
          <Code>npm install shiki</Code>, call <Code>highlightCode</Code> on the
          server and pass what it returns as <Code>colouredLines</Code>, so no
          highlighter is sent to the browser.
        </p>
        <p>
          In a client component, <Code>useHighlightedCode</Code> gives the same
          lines once they are ready, and the block draws plain code until then.
        </p>
      </>
    ),
    code: usage,
    label: "Using CodeBlock",
  },
  props: [
    {
      component: "CodeBlock",
      props: [
        {
          name: "code",
          type: "string",
          description: "Required. The code to show, which Copy copies exactly.",
        },
        {
          name: "language",
          type: '"bash" | "csharp" | "css" | "diff" | "go" | "html" | "java" | "javascript" | "json" | "jsx" | "markdown" | "python" | "rust" | "shell" | "sql" | "tsx" | "typescript" | "yaml"',
          description:
            "Named in the header and to a screen reader. Leave it out and the header holds only Copy.",
        },
        {
          name: "colouredLines",
          type: "HighlightedLine[]",
          description: (
            <>
              The coloured lines from <Code>highlightCode</Code> or{" "}
              <Code>useHighlightedCode</Code>. Leave it out for plain code.
            </>
          ),
        },
        {
          name: "lineNumbers",
          type: "boolean",
          description: "Numbers each line. Selecting the code leaves them out.",
        },
        {
          name: "startLine",
          type: "number",
          description: "The first line's number. 1 unless you set it.",
        },
        {
          name: "highlightedLines",
          type: lineList,
          description:
            "Lines to mark, counted from 1 at the block's first line whatever startLine is.",
        },
        {
          name: "addedLines",
          type: lineList,
          description:
            "Lines to mark as added, counted like highlightedLines. Their count goes in the header.",
        },
        {
          name: "removedLines",
          type: lineList,
          description:
            "Lines to mark as removed, counted like highlightedLines. Their count goes in the header.",
        },
        {
          name: "changes",
          type: "{ added: number; removed: number }",
          description:
            "Counts for the header in place of the marked lines, for a block that shows part of a change.",
        },
        {
          name: "copyName",
          type: "string",
          description: "Copy's words. Copy unless you translate it.",
        },
        {
          name: "copiedName",
          type: "string",
          description:
            "Copy's words after copying. Copied unless you translate it.",
        },
        {
          name: "copiedMessage",
          type: "string",
          description:
            "Read out after copying. Copied to the clipboard unless you translate it.",
        },
        {
          name: "failedName",
          type: "string",
          description:
            "Copy's words when the clipboard refuses. Not copied unless you translate it.",
        },
        {
          name: "failedMessage",
          type: "string",
          description:
            "Read out when the clipboard refuses. Could not copy. Select the code and copy it instead, unless you translate it.",
        },
        {
          name: "addedName",
          type: "string",
          description:
            "Read out before an added line. Added unless you translate it.",
        },
        {
          name: "removedName",
          type: "string",
          description:
            "Read out before a removed line. Removed unless you translate it.",
        },
        {
          name: "codeName",
          type: "(language: string | undefined) => string",
          description:
            "Names the code for a screen reader from the language's name, such as TypeScript code, or Code with no language.",
        },
        {
          name: "changesName",
          type: "(added: number, removed: number) => string",
          description:
            "Reads out the header's counts, such as 3 lines added, 2 removed.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the panel.",
        },
        {
          name: "classNames",
          type: "{ root, header, language, changes, added, removed, copy, scroller, code, line, number, sign, text, screenReaderOnly }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
    {
      component: "highlightCode",
      note: (
        <>
          From <Code>bottega-ui/highlight</Code>.{" "}
          <Code>highlightCode(code, language)</Code> returns a promise of the
          lines to pass as <Code>colouredLines</Code>. It runs on the server or
          in the browser and needs Shiki installed.
        </>
      ),
      props: [
        {
          name: "code",
          type: "string",
          description: "Required. The code to colour.",
        },
        {
          name: "language",
          type: "CodeLanguage | string",
          description:
            "The language to colour it as. Left out or not one CodeBlock knows, the lines come back plain.",
        },
      ],
    },
    {
      component: "useHighlightedCode",
      note: (
        <>
          From <Code>bottega-ui/highlight</Code>, for a client component.{" "}
          <Code>useHighlightedCode(code, language)</Code> returns the coloured
          lines, or <Code>undefined</Code> until they are ready. If colouring
          fails it returns plain lines.
        </>
      ),
      props: [
        {
          name: "code",
          type: "string",
          description: "Required. The code to colour.",
        },
        {
          name: "language",
          type: "CodeLanguage",
          description: "The language to colour it as.",
        },
      ],
    },
  ],
  keyboard: {
    rows: [
      { keys: ["Tab"], does: "Moves to Copy, then to the code." },
      {
        keys: ["Enter", "Space"],
        does: "On Copy, copies the code.",
      },
      {
        keys: ["Left arrow", "Right arrow"],
        does: "On the code, scrolls a line wider than the block.",
      },
    ],
  },
};
