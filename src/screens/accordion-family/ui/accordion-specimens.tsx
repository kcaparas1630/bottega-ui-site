"use client";

import { Accordion, AccordionItem } from "bottega-ui";
import { Specimen, Specimens } from "@/shared/specimen";

export function AccordionStates() {
  return (
    <Specimens>
      <Specimen
        width="wide"
        name="Closed"
        note="A 2px ink line above and below, and a 2px Disabled Fill rule between titles. Each title is a bold row at least 56px tall with a down arrow at its end."
      >
        <Accordion headingLevel={4}>
          <AccordionItem value="sizes" title="Which size should I order?">
            Size M fits most; the ties adjust.
          </AccordionItem>
          <AccordionItem value="stock" title="Will it come back in stock?">
            Most colours return within a month.
          </AccordionItem>
          <AccordionItem value="fabric" title="What is it made of?">
            Washed linen, woven in Lithuania.
          </AccordionItem>
        </Accordion>
      </Specimen>
      <Specimen
        width="wide"
        name="One item open"
        note="The open title's arrow points up, and its panel sits under it in Timetable Grey. Opening another title closes this one."
      >
        <Accordion headingLevel={4} defaultValue={["arrival"]}>
          <AccordionItem value="arrival" title="When will my order arrive?">
            Orders placed before 14:00 leave the same day. Orders placed later
            leave the next working day.
          </AccordionItem>
          <AccordionItem value="address" title="Can I change my address?">
            Yes, until the order leaves.
          </AccordionItem>
          <AccordionItem value="returns" title="How do returns work?">
            Send it back within 30 days for a full refund.
          </AccordionItem>
        </Accordion>
      </Specimen>
      <Specimen
        width="wide"
        name="Several open"
        note="With multiple, opening a title leaves the others as they are."
      >
        <Accordion
          headingLevel={4}
          multiple
          defaultValue={["abroad", "instalments"]}
        >
          <AccordionItem value="abroad" title="Do you ship abroad?">
            To most of Europe, in three to five days.
          </AccordionItem>
          <AccordionItem value="instalments" title="Can I pay in instalments?">
            Yes, in three payments a month apart.
          </AccordionItem>
          <AccordionItem value="care" title="How do I wash the apron?">
            Cold, inside out, and hang it to dry.
          </AccordionItem>
        </Accordion>
      </Specimen>
      <Specimen
        width="wide"
        name="With a disabled item"
        note="Gift wrapping and its arrow are Disabled Border grey and the title is struck through. Tab skips it, and pressing it does nothing."
      >
        <Accordion headingLevel={4}>
          <AccordionItem
            value="collect"
            title="Can I collect it from the shop?"
          >
            Yes, from the next working day.
          </AccordionItem>
          <AccordionItem value="gift-wrap" title="Gift wrapping" disabled>
            Not available on this order.
          </AccordionItem>
          <AccordionItem value="receipt" title="Where is my receipt?">
            In the email that confirmed your order.
          </AccordionItem>
        </Accordion>
      </Specimen>
    </Specimens>
  );
}
