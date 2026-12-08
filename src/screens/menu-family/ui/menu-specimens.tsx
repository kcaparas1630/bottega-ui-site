"use client";

import { Button, Menu, MenuGroup, MenuItem, MenuSeparator } from "bottega-ui";
import { Specimen, Specimens } from "@/shared/specimen";

export function MenuStates() {
  return (
    <Specimens>
      <Specimen
        name="Rows"
        note="Open it to see a Panel White list with the 2px ink edge, 8px under its button and lined up with its start edge. The highlighted row fills with Ink Edge and its words turn white."
      >
        <Menu trigger={<Button>Order #2041</Button>} label="Order actions">
          <MenuItem>Edit address</MenuItem>
          <MenuItem>Duplicate order</MenuItem>
          <MenuItem>Print receipt</MenuItem>
        </Menu>
      </Specimen>
      <Specimen
        name="With a disabled row"
        note="Export as PDF is grey. The arrow keys stop on it, where it sinks to Disabled Fill, and choosing it does nothing."
      >
        <Menu trigger={<Button>Order #2041</Button>} label="Order actions">
          <MenuItem>Edit address</MenuItem>
          <MenuItem>Duplicate order</MenuItem>
          <MenuItem disabled>Export as PDF</MenuItem>
        </Menu>
      </Specimen>
      <Specimen
        name="With a destructive row"
        note="Cancel order sits below a separator in Signal Red. Highlighted, it fills with Signal Red and its words turn white."
      >
        <Menu trigger={<Button>Order #2041</Button>} label="Order actions">
          <MenuItem>Edit address</MenuItem>
          <MenuItem>Duplicate order</MenuItem>
          <MenuSeparator />
          <MenuItem destructive>Cancel order</MenuItem>
        </Menu>
      </Specimen>
      <Specimen
        name="With groups"
        note="Each group sits under a grey heading, which names it to a screen reader. A separator splits the two."
      >
        <Menu trigger={<Button>Export</Button>} label="Export">
          <MenuGroup label="Format">
            <MenuItem>CSV</MenuItem>
            <MenuItem>Excel</MenuItem>
            <MenuItem disabled>PDF</MenuItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuGroup label="Send to">
            <MenuItem>Email</MenuItem>
            <MenuItem>Shared drive</MenuItem>
          </MenuGroup>
        </Menu>
      </Specimen>
      <Specimen
        name="From a button at the end"
        note="The list lines up with its button's end edge, and stays inside the screen."
      >
        <div className="flex justify-end">
          <Menu trigger={<Button aria-label="More">⋯</Button>} label="More">
            <MenuItem>Rename</MenuItem>
            <MenuItem>Duplicate</MenuItem>
            <MenuSeparator />
            <MenuItem destructive>Delete</MenuItem>
          </Menu>
        </div>
      </Specimen>
    </Specimens>
  );
}
