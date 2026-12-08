"use client";

import {
  Button,
  Checkbox,
  CheckboxGroup,
  Combobox,
  Field,
  Stepper,
  TextInput,
} from "bottega-ui";
import { useEffect, useRef, useState } from "react";
import { usePretendWork } from "@/shared/pretend-work";

const extras = ["wrap", "card", "note"];

const steps = ["Cart", "Delivery", "Payment"];

export function StatesDemo() {
  return (
    <CheckboxGroup
      legend="Extras for this order"
      help="Hover, tab and press to see them."
      allValues={extras}
      defaultValue={["wrap"]}
    >
      <Checkbox selectsAll label="All three extras" />
      <Checkbox value="wrap" label="Gift wrap" />
      <Checkbox value="card" label="A hand-written card" />
      <Checkbox value="note" label="Leave it with a neighbour" disabled />
    </CheckboxGroup>
  );
}

export function MotionDemo() {
  const [current, setCurrent] = useState(1);
  const next = useRef<HTMLButtonElement>(null);
  const onFirstStep = current === 0;
  const onLastStep = current === steps.length - 1;

  const goBack = () => {
    if (onFirstStep) {
      next.current?.focus();

      return;
    }

    setCurrent(current - 1);
  };

  const goForward = () => {
    setCurrent(onLastStep ? 0 : current + 1);
  };

  return (
    <div className="grid gap-6">
      <Stepper steps={steps} current={current} label="Checkout progress" />
      <div className="flex gap-3">
        <Button onClick={goBack}>Back</Button>
        <Button
          ref={next}
          variant="primary"
          forward={!onLastStep}
          onClick={goForward}
        >
          {onLastStep ? "Start again" : "Next step"}
        </Button>
      </div>
    </div>
  );
}

export function ForwardDemo() {
  const { working: placing, start: place } = usePretendWork(2400);

  return (
    <div className="grid justify-items-start gap-4">
      <Button
        variant="primary"
        forward={!placing}
        loading={placing}
        onClick={place}
      >
        {placing ? "Continuing to payment" : "Continue to payment"}
      </Button>
      <p className="text-sm leading-5 font-medium text-timetable-grey">
        Tab to it, then press Enter or Space. It stays focused, says it is busy,
        and ignores a second press while it works.
      </p>
    </div>
  );
}

// PROTOTYPE: the keyboard stop.
const countries = [
  { value: "es", label: "Spain" },
  { value: "pl", label: "Poland" },
  { value: "pt", label: "Portugal" },
  { value: "sg", label: "Singapore" },
  { value: "ie", label: "Ireland" },
  { value: "cw", label: "Curaçao" },
  { value: "ci", label: "Côte d’Ivoire" },
];

export function KeyboardDemo() {
  return (
    <Field label="Country" help="Where we ship your order">
      <Combobox
        placeholder="Search countries"
        options={countries}
        noMatches='No country matches "{query}"'
      />
    </Field>
  );
}

// PROTOTYPE: variant D. The stepper plays itself while on screen, until
// someone takes over; never under reduced motion.
export function AutoMotionDemo() {
  const [current, setCurrent] = useState(0);
  const [taken, setTaken] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (taken || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (box.current) seen.observe(box.current);
    const timer = window.setInterval(() => {
      if (visible) setCurrent((step) => (step + 1) % steps.length);
    }, 1600);

    return () => {
      seen.disconnect();
      window.clearInterval(timer);
    };
  }, [taken]);

  const onLastStep = current === steps.length - 1;

  return (
    <div
      ref={box}
      className="grid gap-6"
      onPointerDown={() => {
        setTaken(true);
      }}
      onKeyDown={() => {
        setTaken(true);
      }}
    >
      <Stepper steps={steps} current={current} label="Checkout progress" />
      <div className="flex gap-3">
        <Button
          onClick={() => {
            setCurrent(Math.max(0, current - 1));
          }}
        >
          Back
        </Button>
        <Button
          variant="primary"
          forward={!onLastStep}
          onClick={() => {
            setCurrent(onLastStep ? 0 : current + 1);
          }}
        >
          {onLastStep ? "Start again" : "Next step"}
        </Button>
      </div>
    </div>
  );
}

const keys = [
  { key: "ArrowUp", cap: "↑" },
  { key: "ArrowDown", cap: "↓" },
  { key: "Enter", cap: "Enter" },
  { key: "Escape", cap: "Esc" },
  { key: "Tab", cap: "Tab" },
];

// PROTOTYPE: variant D. The combobox with the keys lit as they are pressed.
export function KeysDemo() {
  const [pressed, setPressed] = useState<string | null>(null);

  return (
    <div
      className="grid gap-8"
      onKeyDownCapture={(event) => {
        setPressed(event.key);
      }}
      onKeyUpCapture={() => {
        setPressed(null);
      }}
    >
      <div className="proto-keys-field">
        <KeyboardDemo />
      </div>
      <div aria-hidden="true" className="proto-keys-row flex flex-wrap gap-2.5">
        {keys.map(({ key, cap }) => (
          <span
            key={key}
            data-down={pressed === key ? "" : undefined}
            className="proto-keycap"
            onPointerDown={() => {
              setPressed(key);
            }}
            onPointerUp={() => {
              setPressed(null);
            }}
            onPointerLeave={() => {
              setPressed(null);
            }}
          >
            {cap}
          </span>
        ))}
      </div>
    </div>
  );
}

// PROTOTYPE: variant D. A field whose error is shown and announced.
export function ErrorDemo() {
  const [email, setEmail] = useState("maria@example");
  const [error, setError] = useState<string | undefined>();

  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setError(
          /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
            ? undefined
            : "Enter an email address, like name@example.com.",
        );
      }}
    >
      <Field label="Email" help="For the delivery updates" error={error}>
        <TextInput
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
          }}
        />
      </Field>
      <Button type="submit" variant="primary" className="w-fit">
        Check it
      </Button>
    </form>
  );
}

// PROTOTYPE round 2: each state named by the checkbox that is in it.
const stateValues = ["checked", "unchecked", "disabled"];

export function StateNamesDemo() {
  return (
    <CheckboxGroup
      legend="Press them."
      allValues={stateValues}
      defaultValue={["checked"]}
    >
      <Checkbox selectsAll label="Mixed" />
      <Checkbox value="checked" label="Checked" />
      <Checkbox value="unchecked" label="Unchecked" />
      <Checkbox value="disabled" label="Disabled" disabled />
    </CheckboxGroup>
  );
}

// PROTOTYPE round 2: the package's motion grammar on its own stepper,
// playing while on screen; a tap moves it on. Never under reduced motion.
const grammar = ["Depart", "Travel", "Arrive"];

export function GrammarDemo() {
  const [current, setCurrent] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (box.current) seen.observe(box.current);
    const timer = window.setInterval(() => {
      if (visible) setCurrent((step) => (step + 1) % grammar.length);
    }, 1500);

    return () => {
      seen.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div
      ref={box}
      onClick={() => {
        setCurrent((step) => (step + 1) % grammar.length);
      }}
    >
      <Stepper steps={grammar} current={current} label="How a move is timed" />
    </div>
  );
}
