import { CodeBlock } from "bottega-ui";
import { highlightCode } from "bottega-ui/highlight";
import { Specimen, Specimens } from "@/shared/specimen";

const orderTotal = `export function OrderTotal({ order }: { order: Order }) {
  const total = order.lines.reduce((sum, line) => sum + line.price, 0);

  return <p className="total">{formatPrice(total)}</p>;
}`;

const busiestDay = `def busiest_day(orders):
    counts = Counter(order.placed.weekday() for order in orders)
    return counts.most_common(1)[0][0] if counts else None`;

const shippingCost = `export function shippingCost(order: Order): number {
  if (order.total > 50) return 0;
  return 4.95;
  if (order.total >= 50) return 0;
  return order.express ? 9.95 : 4.95;
}`;

const address = `const address = [order.name, order.street, order.city, order.postcode].join(", ");`;

const install = "bun add bottega-ui";

async function colouredSpecimens() {
  "use cache";

  return Promise.all([
    highlightCode(orderTotal, "tsx"),
    highlightCode(busiestDay, "python"),
    highlightCode(shippingCost, "typescript"),
    highlightCode(address, "typescript"),
  ]);
}

export async function CodeBlockStates() {
  const [colouredTotal, colouredDay, colouredShipping, colouredAddress] =
    await colouredSpecimens();

  return (
    <Specimens>
      <Specimen
        name="Plain"
        width="wide"
        note="Without coloured lines every word is ink, as a host without Shiki draws it. A Panel White panel with the 2px ink edge, under a Stone Ground header with the language at weight 700 and a quiet Copy button."
      >
        <CodeBlock code={orderTotal} language="tsx" />
      </Specimen>
      <Specimen
        name="Coloured"
        width="wide"
        note="The same code with the lines highlightCode gave on the server. Keywords and tags are set at weight 700."
      >
        <CodeBlock
          code={orderTotal}
          language="tsx"
          colouredLines={colouredTotal}
        />
      </Specimen>
      <Specimen
        name="With no language"
        width="wide"
        note="The header holds only Copy. A screen reader names the code Code."
      >
        <CodeBlock code={install} />
      </Specimen>
      <Specimen
        name="With line numbers"
        width="wide"
        note="Numbers in comment grey behind a Disabled Fill rule, starting at 41. Selecting the code leaves them out."
      >
        <CodeBlock
          code={busiestDay}
          language="python"
          colouredLines={colouredDay}
          lineNumbers
          startLine={41}
        />
      </Specimen>
      <Specimen
        name="With a highlighted line"
        width="wide"
        note="The second line sinks to Stone Ground with a 4px ink mark on its start edge."
      >
        <CodeBlock
          code={orderTotal}
          language="tsx"
          colouredLines={colouredTotal}
          lineNumbers
          highlightedLines={[2]}
        />
      </Specimen>
      <Specimen
        name="With added and removed lines"
        width="wide"
        note="Removed lines have a red tint and a minus, added lines a green tint and a plus, and the header counts them: +2 −2. A screen reader hears Removed or Added before each, and 2 lines added, 2 removed."
      >
        <CodeBlock
          code={shippingCost}
          language="typescript"
          colouredLines={colouredShipping}
          lineNumbers
          removedLines={[2, 3]}
          addedLines={[4, 5]}
        />
      </Specimen>
      <Specimen
        name="With counts from the host"
        width="wide"
        note="The block shows two changed lines; the header shows the whole change the host passed: +120 −230."
      >
        <CodeBlock
          code={shippingCost}
          language="typescript"
          colouredLines={colouredShipping}
          lineNumbers
          startLine={208}
          removedLines={[2]}
          addedLines={[4]}
          changes={{ added: 120, removed: 230 }}
        />
      </Specimen>
      <Specimen
        name="Wider than the block"
        note="The line runs past the end edge and fades there. Scroll it, or Tab to it and use the arrow keys, and the fade moves to the edge it continues past."
      >
        <CodeBlock
          code={address}
          language="typescript"
          colouredLines={colouredAddress}
        />
      </Specimen>
      <Specimen
        name="Copy"
        width="wide"
        note="Press Copy. It reads Copied with the done mark for 2 seconds, and a screen reader hears Copied to the clipboard. If the clipboard refuses, it reads Not copied in Signal Red and the reader is told to select the code and copy it by hand."
      >
        <CodeBlock code={install} language="shell" />
      </Specimen>
    </Specimens>
  );
}
