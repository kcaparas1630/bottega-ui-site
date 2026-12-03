"use client";

import { Button, Stepper } from "bottega-ui";
import { useState } from "react";
import { Specimen, Specimens } from "../_family/doc-parts";

const checkout = ["Cart", "Delivery", "Payment", "Review"];

/**
 * Neither button is ever disabled, so keyboard focus never falls to the page.
 */
function MovingStepper() {
  const [current, setCurrent] = useState(1);
  const [reached, setReached] = useState(1);
  const [complete, setComplete] = useState(false);
  const last = checkout.length - 1;

  return (
    <div className="grid gap-6">
      <Stepper
        steps={checkout}
        current={current}
        reached={reached}
        complete={complete}
        label="Checkout progress"
        onReturn={setCurrent}
      />
      <div className="flex flex-wrap gap-3">
        <Button
          onClick={() => {
            if (complete) {
              setComplete(false);
              return;
            }
            setCurrent(Math.max(0, current - 1));
          }}
        >
          Back
        </Button>
        <Button
          variant="primary"
          forward={!complete}
          onClick={() => {
            if (complete) {
              setComplete(false);
              setCurrent(0);
              setReached(0);
              return;
            }
            if (current === last) {
              setComplete(true);
              return;
            }
            setCurrent(current + 1);
            setReached(Math.max(reached, current + 1));
          }}
        >
          {complete ? "Start again" : current === last ? "Finish" : "Next step"}
        </Button>
      </div>
    </div>
  );
}

export function StepperStates() {
  return (
    <Specimens>
      <Specimen
        width="wide"
        name="Moving"
        note="Press Next step: the line travels to the next stop at a steady speed and the stop arrives with a small overshoot. Going back returns quicker than it went. Each done stop here is a button that returns to its step. Under reduced motion every change is instant."
      >
        <MovingStepper />
      </Specimen>
      <Specimen
        width="wide"
        name="On its first step"
        note="The current stop takes a yellow ring inside an ink ring. Stops ahead are grey rings; the first one ahead is called next, the rest later."
      >
        <Stepper steps={checkout} current={0} />
      </Specimen>
      <Specimen
        width="wide"
        name="Part way"
        note="Done stops fill yellow with an ink edge and carry the ink check. The line is yellow behind the person and grey ahead."
      >
        <Stepper steps={checkout} current={1} />
      </Specimen>
      <Specimen
        width="wide"
        name="Returned to after reaching further"
        note="The person reached Review, then came back to Delivery. Payment stays done, drawn with its ink check on white so yellow stays behind the person, and the line is travelled only up to the current stop."
      >
        <Stepper steps={checkout} current={1} reached={3} />
      </Specimen>
      <Specimen width="wide" name="On its last step">
        <Stepper steps={checkout} current={3} />
      </Specimen>
      <Specimen
        width="wide"
        name="Complete"
        note="Every stop is done and the whole line is travelled."
      >
        <Stepper steps={checkout} current={3} complete />
      </Specimen>
      <Specimen
        width="wide"
        name="Given long labels"
        note="Stops are spaced by their labels. A label wraps onto a second line, and one too long for two is cut, with its full text still available."
      >
        <Stepper
          steps={[
            "Your basket",
            "Delivery address, time slot and instructions for the courier",
            "Payment details",
            "Review and place the order",
          ]}
          current={1}
        />
      </Specimen>
      <Specimen
        name="Narrow, part way"
        note="Below 34rem of its own width the stepper keeps its stops, hides their labels from sight but not from assistive technology, and shows the current step and its position."
      >
        <Stepper steps={checkout} current={1} />
      </Specimen>
      <Specimen
        name="Narrow and complete"
        note="It says its steps are done instead of naming the last step."
      >
        <Stepper steps={checkout} current={3} complete />
      </Specimen>
      <Specimen
        name="Narrow, showing its position only"
        note="For a page whose heading already names the step."
      >
        <Stepper steps={checkout} current={1} positionText="position only" />
      </Specimen>
    </Specimens>
  );
}
