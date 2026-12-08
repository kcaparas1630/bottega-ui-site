"use client";

import {
  Table,
  TableBody,
  type TableColumn,
  TableFooter,
  TableRow,
} from "bottega-ui";
import { Specimen, Specimens } from "@/shared/specimen";

const orderColumns: TableColumn[] = [
  { id: "order", label: "Order" },
  { id: "placed", label: "Placed" },
  { id: "status", label: "Status" },
  { id: "total", label: "Total", numeric: true },
];

const orders = [
  {
    order: "#1042",
    placed: "3 December",
    status: "On its way",
    total: "€84.00",
  },
  {
    order: "#1037",
    placed: "28 November",
    status: "Delivered to Calle Mayor 12, left with the neighbour at number 14",
    total: "€126.50",
  },
  {
    order: "#1029",
    placed: "19 November",
    status: "Delivered",
    total: "€9.90",
  },
];

const basketColumns: TableColumn[] = [
  { id: "item", label: "Item" },
  { id: "quantity", label: "Qty", numeric: true },
  { id: "price", label: "Price", numeric: true },
];

function Orders({ footer = false }: { footer?: boolean }) {
  return (
    <Table
      caption="Your orders"
      description="The last 30 days"
      empty="No orders yet. Your first one shows here."
      columns={orderColumns}
    >
      <TableBody>
        {orders.map((row) => (
          <TableRow key={row.order} cells={row} />
        ))}
      </TableBody>
      {footer && (
        <TableFooter>
          <TableRow cells={{ order: "Total", total: "€220.40" }} />
        </TableFooter>
      )}
    </Table>
  );
}

export function TableStates() {
  return (
    <Specimens>
      <Specimen
        width="wide"
        name="Rows under column headers"
        note="Panel White with the 2px ink edge. The caption sits at weight 800 with its description in grey, and the column headers sit on Stone Ground between two ink lines. The first column names each row in bold, and rows are divided by the Disabled Fill line. A long status wraps; the table never scrolls sideways."
      >
        <Orders />
      </Specimen>
      <Specimen
        width="wide"
        name="With numeric columns"
        note="Qty and Price are numeric: their headers and figures sit at the end edge, in tabular figures so the digits line up."
      >
        <Table caption="Basket" columns={basketColumns}>
          <TableBody>
            <TableRow
              cells={{ item: "Linen apron", quantity: "2", price: "€96.00" }}
            />
            <TableRow
              cells={{ item: "Brass pen", quantity: "1", price: "€38.50" }}
            />
          </TableBody>
        </Table>
      </Specimen>
      <Specimen
        width="wide"
        name="With a footer"
        note="The total sits at weight 800 above an ink line. Its row leaves Placed and Status out, and those cells stay empty, so the total keeps its place under its header."
      >
        <Orders footer />
      </Specimen>
      <Specimen
        name="Narrow"
        note="The same orders and total, below 40rem of the table's own width. The header row goes and each row is one item: the order and its total on the first line, then each other cell beside its column's name in Timetable Grey. The footer is the last item. It measures the space it is given, so it reads as a list here on a wide screen too."
      >
        <Orders footer />
      </Specimen>
      <Specimen
        width="wide"
        name="Empty"
        note="A table with no rows keeps its caption and headers, and says why in grey where the rows would be."
      >
        <Table
          caption="Your orders"
          description="The last 30 days"
          empty="No orders yet. Your first one shows here."
          columns={orderColumns}
        >
          <TableBody />
        </Table>
      </Specimen>
    </Specimens>
  );
}
