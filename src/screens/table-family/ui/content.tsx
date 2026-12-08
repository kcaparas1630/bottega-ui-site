import { Code } from "@/shared/rich-text";
import { type FamilyContent } from "@/widgets/documentation-page";
import { TableStates } from "./table-specimens";

const usage = `import {
  Table,
  TableBody,
  type TableColumn,
  TableFooter,
  TableRow,
} from "bottega-ui";

const columns: TableColumn[] = [
  { id: "order", label: "Order" },
  { id: "placed", label: "Placed", className: "whitespace-nowrap" },
  { id: "status", label: "Status" },
  { id: "total", label: "Total", numeric: true },
];

type Order = { order: string; placed: string; status: string; total: string };

export function YourOrders({
  orders,
  total,
}: {
  orders: Order[];
  total: string;
}) {
  return (
    <Table
      caption="Your orders"
      description="The last 30 days"
      empty="No orders yet. Your first one shows here."
      columns={columns}
    >
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.order} cells={order} />
        ))}
      </TableBody>
      <TableFooter>
        <TableRow cells={{ order: "Total", total }} />
      </TableFooter>
    </Table>
  );
}`;

export const tableFamily: FamilyContent = {
  slug: "table",
  intro: (
    <>
      <p>
        A table shows rows of data under column headers, named by its caption,
        such as a person&apos;s orders with the date, status and total of each.
        TableBody holds the rows, TableFooter holds a row of totals, and each
        TableRow takes its cells keyed by column.
      </p>
      <p>
        The first column names each row, and the last numeric column is its
        value. Below 40rem of its own width a table reads as a list, one item
        per row, and stays a table to a screen reader. It follows the width of
        the space it is placed in, not the screen&apos;s.
      </p>
    </>
  ),
  tryIt: (
    <>
      Narrow the window and watch the wide tables below turn into lists once
      they have less than 40rem.
    </>
  ),
  states: <TableStates />,
  usage: {
    prose: (
      <>
        <p>
          Describe each column once in <Code>columns</Code>, with an{" "}
          <Code>id</Code> and a <Code>label</Code>, and mark the ones that hold
          figures <Code>numeric</Code>. Each <Code>TableRow</Code> takes{" "}
          <Code>cells</Code>, an object keyed by column id, such as a row
          fetched from a database. A row that leaves a column out gets an empty
          cell, so nothing shifts. While you develop, a cell for a column the
          table does not have logs a warning.
        </p>
        <p>
          Give it <Code>empty</Code> to say why there are no rows. A
          column&apos;s <Code>className</Code> reaches each of its cells, such
          as to keep a date on one line.
        </p>
      </>
    ),
    code: usage,
    label: "Using Table with a footer",
  },
  props: [
    {
      component: "Table",
      props: [
        {
          name: "caption",
          type: "ReactNode",
          description: "Required. Names the table.",
        },
        {
          name: "description",
          type: "ReactNode",
          description:
            "A grey line under the caption, which describes the table.",
        },
        {
          name: "columns",
          type: "{ id: string; label: ReactNode; numeric?: boolean; className?: string }[]",
          description:
            "Required. The columns, in order, each drawing its own header. The first names each row; the last numeric one is each row's value. A numeric column sits at the end edge in tabular figures.",
        },
        {
          name: "empty",
          type: "ReactNode",
          description: "Shown where the rows would be when TableBody has none.",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "TableBody and TableFooter.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes for the table's outer box.",
        },
        {
          name: "classNames",
          type: "{ root, table, caption, description, head, headRow, column, body, foot, row, cell, label, empty }",
          description: "Classes for each part, each a string.",
        },
      ],
    },
    {
      component: "TableBody",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "The TableRow rows.",
        },
      ],
    },
    {
      component: "TableFooter",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description:
            "The rows of totals. Below 40rem they keep no column name on their title and value.",
        },
      ],
    },
    {
      component: "TableRow",
      props: [
        {
          name: "cells",
          type: "Record<string, ReactNode>",
          description:
            "Required. The row's cells, keyed by column id. A column left out gets an empty cell.",
        },
      ],
    },
  ],
  keyboard: {
    prose: (
      <p>
        A table has no keys of its own. A screen reader moves through it as a
        table at any width.
      </p>
    ),
  },
};
