"use client";

import {
  Button,
  Checkbox,
  Field,
  Radio,
  RadioGroup,
  Select,
  Stepper,
  Switch,
  TextInput,
} from "bottega-ui";
import { type CSSProperties, useId, useState } from "react";
import { CodeBlock } from "../code-block";
import {
  type ColourToken,
  type Corner,
  type Motion,
  type Settings,
  type Typeface,
  contrast,
  corners,
  houseSettings,
  isHex,
  overrideCss,
  previewProperties,
  typefaces,
} from "./tokens";
import { useCopy } from "../_shared/use-copy";

const smallTextMinimum = 4.5;

function ratio(value: number) {
  return `${(Math.floor(value * 10) / 10).toFixed(1)}:1`;
}

function ColourControl({
  label,
  help,
  value,
  onChange,
  contrastNote,
}: {
  label: string;
  help: string;
  value: string;
  onChange: (value: string) => void;
  contrastNote?: { text: string; under: boolean } | undefined;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const noteId = useId();
  const shown = draft ?? value;
  const typedWrong = draft !== null && !isHex(normalise(draft));

  return (
    <div className="grid gap-1">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <Field
          label={label}
          help={help}
          error={
            typedWrong ? "Six hex digits after a #, like #f2b90c" : undefined
          }
        >
          <TextInput
            value={shown}
            spellCheck={false}
            autoComplete="off"
            className="font-mono"
            onChange={(event) => {
              const typed = event.target.value;
              setDraft(typed);
              const hex = normalise(typed);
              if (isHex(hex)) onChange(hex.toLowerCase());
            }}
            onBlur={() => {
              if (draft !== null && isHex(normalise(draft))) setDraft(null);
            }}
          />
        </Field>
        <input
          type="color"
          aria-label={`Pick the ${label.toLowerCase()}`}
          aria-describedby={contrastNote ? noteId : undefined}
          value={value}
          onChange={(event) => {
            setDraft(null);
            onChange(event.target.value.toLowerCase());
          }}
          className="mt-[27px] h-12 w-14 cursor-pointer rounded-control border-2 border-sign-ink bg-panel-white p-1 focus-visible:focus-ring"
        />
      </div>
      {contrastNote ? (
        <p
          id={noteId}
          className={
            contrastNote.under
              ? "border-l-4 border-signal-red pl-3 text-[15px] leading-snug font-bold text-signal-red"
              : "text-[15px] leading-snug font-medium text-timetable-grey"
          }
        >
          {contrastNote.text}
        </p>
      ) : null}
    </div>
  );
}

function normalise(typed: string) {
  const trimmed = typed.trim();
  return trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
}

const steps = ["Basket", "Delivery", "Payment"];

/** A small checkout step, made only of bottega-ui components. */
function Composition() {
  const [current, setCurrent] = useState(1);
  const last = current === steps.length - 1;

  return (
    <div className="grid gap-8 rounded-panel border-2 border-sign-ink bg-panel-white p-5 text-sign-ink md:p-8">
      <Stepper steps={steps} current={current} label="Checkout progress" />
      <div className="grid gap-2">
        <Field label="Email" help="For the delivery updates">
          <TextInput type="email" defaultValue="ada@example.com" />
        </Field>
        <RadioGroup legend="Delivery" defaultValue="standard">
          <Radio value="standard" label="Standard" help="Three to five days, free" />
          <Radio value="next-day" label="Next day" help="Order by 8pm, £4.95" />
        </RadioGroup>
      </div>
      <div className="grid gap-1">
        <Checkbox label="Gift wrap" help="Brown paper, no plastic" defaultChecked />
        <Switch label="Text me when it is out for delivery" />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button
          onClick={() => {
            setCurrent(Math.max(0, current - 1));
          }}
        >
          Back
        </Button>
        <Button
          variant="primary"
          forward={!last}
          onClick={() => {
            setCurrent(last ? 0 : current + 1);
          }}
        >
          {last ? "Start again" : "Continue to payment"}
        </Button>
      </div>
    </div>
  );
}

function CopyCss({ css }: { css: string }) {
  const [state, copy] = useCopy();

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button
        onClick={() => {
          copy(css);
        }}
      >
        {state === "copied" ? "Copied" : "Copy the CSS"}
      </Button>
      <p role="status" className="text-[15px] font-bold text-timetable-grey">
        {state === "copied" && "Copied the CSS."}
        {state === "blocked" &&
          "Copying is blocked here. Select the CSS and copy it."}
      </p>
    </div>
  );
}

export function Playground() {
  const [settings, setSettings] = useState<Settings>(houseSettings);
  // Bumped on reset so every colour field drops a half-typed value too.
  const [resets, setResets] = useState(0);
  const { colours } = settings;

  function setColour(token: ColourToken, value: string) {
    setSettings((now) => ({
      ...now,
      colours: { ...now.colours, [token]: value },
    }));
  }

  const accent = colours["--color-line-yellow"];
  const ink = colours["--color-sign-ink"];
  const surface = colours["--color-panel-white"];
  const ground = colours["--color-stone-ground"];
  const labelContrast = contrast(accent, ink);
  const inkContrast = contrast(ink, surface);
  const groundContrast = contrast(ink, ground);
  const css = overrideCss(settings);

  return (
    <div className="grid gap-16">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-16">
        <section aria-labelledby="controls" className="grid gap-10">
          <h2 id="controls" className="sr-only">
            Tokens
          </h2>

          <div className="grid gap-6">
            <ColourControl
              key={`colour-0-${String(resets)}`}
              label="Forward colour"
              help="The one forward action, and progress"
              value={accent}
              onChange={(value) => {
                setColour("--color-line-yellow", value);
              }}
              contrastNote={{
                under: labelContrast < smallTextMinimum,
                text:
                  labelContrast < smallTextMinimum
                    ? `The ink label on this colour is ${ratio(labelContrast)}, under the 4.5:1 that text this size needs. Choose a lighter or darker colour, or change the ink.`
                    : `The ink label on this colour is ${ratio(labelContrast)}.`,
              }}
            />
            <ColourControl
              key={`colour-1-${String(resets)}`}
              label="Ink"
              help="Text, borders, checked fills and focus rings"
              value={ink}
              onChange={(value) => {
                setColour("--color-sign-ink", value);
              }}
              contrastNote={{
                under: inkContrast < smallTextMinimum,
                text:
                  inkContrast < smallTextMinimum
                    ? `Ink on the surface is ${ratio(inkContrast)}, under the 4.5:1 that text needs.`
                    : `Ink on the surface is ${ratio(inkContrast)}.`,
              }}
            />
            <ColourControl
              key={`colour-2-${String(resets)}`}
              label="Surface"
              help="The fill inside every control"
              value={surface}
              onChange={(value) => {
                setColour("--color-panel-white", value);
              }}
            />
            <ColourControl
              key={`colour-3-${String(resets)}`}
              label="Ground"
              help="The page behind, and hover fills"
              value={ground}
              onChange={(value) => {
                setColour("--color-stone-ground", value);
              }}
              contrastNote={
                groundContrast < smallTextMinimum
                  ? {
                      under: true,
                      text: `Ink on the ground is ${ratio(groundContrast)}, under the 4.5:1 that text needs.`,
                    }
                  : undefined
              }
            />
          </div>

          <Field label="Typeface" help="Every component reads one family">
            <Select
              options={typefaces.map(({ value, label }) => ({ value, label }))}
              value={settings.typeface}
              onValueChange={(value) => {
                const face = typefaces.find((each) => each.value === value);
                if (face) {
                  setSettings((now) => ({
                    ...now,
                    typeface: face.value as Typeface,
                  }));
                }
              }}
            />
          </Field>

          <RadioGroup
            legend="Corners"
            help="Buttons, inputs, checkboxes. Round parts stay round."
            value={settings.corner}
            onValueChange={(value) => {
              const corner = corners.find((each) => each.value === value);
              if (corner) {
                setSettings((now) => ({
                  ...now,
                  corner: corner.value as Corner,
                }));
              }
            }}
          >
            {corners.map((corner) => (
              <Radio key={corner.value} value={corner.value} label={corner.label} />
            ))}
          </RadioGroup>

          <RadioGroup
            legend="Motion"
            help="If your system asks for reduced motion, the components already keep still."
            value={settings.motion}
            onValueChange={(value) => {
              if (value === "house" || value === "calmer" || value === "off") {
                setSettings((now) => ({ ...now, motion: value as Motion }));
              }
            }}
          >
            <Radio value="house" label="House" help="Depart, travel, arrive" />
            <Radio value="calmer" label="Calmer" help="Slower, and no overshoot" />
            <Radio value="off" label="Off" help="Every change is instant" />
          </RadioGroup>

          <div>
            <Button
              onClick={() => {
                setSettings(houseSettings);
                setResets((count) => count + 1);
              }}
            >
              Reset to the house values
            </Button>
          </div>
        </section>

        <figure className="grid gap-4 lg:sticky lg:top-24">
          <div
            data-token-scope=""
            style={previewProperties(settings) as CSSProperties}
            className="rounded-panel bg-stone-ground p-4 font-house text-sign-ink md:p-8"
          >
            <Composition />
          </div>
          <figcaption className="text-base font-bold text-timetable-grey">
            Only the preview restyles. The rest of this page keeps the house
            values.
          </figcaption>
        </figure>
      </div>

      <section aria-labelledby="your-css" className="grid gap-6 border-t-2 border-sign-ink pt-8">
        <div className="grid gap-3">
          <h2
            id="your-css"
            className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold tracking-[-0.03em]"
          >
            Your CSS
          </h2>
          <p className="max-w-[40rem] text-lg leading-relaxed font-medium text-timetable-grey">
            Put it in the CSS file your app already loads, after the
            package&apos;s stylesheet. Only the tokens you changed are in it.
          </p>
        </div>
        <CodeBlock code={css} label="Your token overrides" />
        <CopyCss css={css} />
      </section>
    </div>
  );
}
