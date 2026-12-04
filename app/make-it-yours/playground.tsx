"use client";

import {
  Button,
  Checkbox,
  CheckboxGroup,
  Field,
  List,
  ListRow,
  Radio,
  RadioGroup,
  Select,
  Stepper,
  Switch,
  Textarea,
  TextInput,
} from "bottega-ui";
import {
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { useCopy } from "../_shared/use-copy";
import { CodeBlock } from "../code-block";
import {
  type ColourToken,
  type Corner,
  type Motion,
  type Settings,
  contrastVerdict,
  corners,
  houseSettings,
  overrideCss,
  parseHex,
  previewProperties,
  typefaces,
} from "./tokens";

/**
 * Tabs that switch one panel, with the arrow keys moving between them. The
 * selected tab draws the same raised chip everywhere on this page.
 */
function Tabs<Id extends string>({
  label,
  tabs,
  selected,
  onSelect,
  panel,
  className = "",
  tabClassName = "",
}: {
  label: string;
  tabs: readonly { id: Id; label: string }[];
  selected: Id;
  onSelect: (id: Id) => void;
  panel: string;
  className?: string;
  tabClassName?: string;
}) {
  const prefix = useId();
  const move = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const index = tabs.findIndex((tab) => tab.id === selected);
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = tabs[(index + step + tabs.length) % tabs.length];
    if (!next) return;
    onSelect(next.id);
    document.getElementById(`${prefix}-${next.id}`)?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={`flex gap-1 ${className}`}
      onKeyDown={move}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`${prefix}-${tab.id}`}
          aria-selected={selected === tab.id}
          aria-controls={panel}
          tabIndex={selected === tab.id ? 0 : -1}
          className={`min-h-10 rounded-control border-2 border-transparent px-3 text-[15px] font-bold whitespace-nowrap text-timetable-grey hover:text-sign-ink focus-visible:focus-ring aria-selected:border-sign-ink aria-selected:bg-panel-white aria-selected:text-sign-ink ${tabClassName}`}
          onClick={() => {
            onSelect(tab.id);
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

/** One colour token: its swatch, which opens the picker, its name, and its hex. */
function ColourRow({
  label,
  help,
  value,
  onChange,
  note,
}: {
  label: string;
  help: string;
  value: string;
  onChange: (value: string) => void;
  note?: { text: string; under: boolean } | undefined;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const id = useId();
  const shown = draft ?? value;
  const typedWrong = draft !== null && parseHex(draft) === null;
  const described = [typedWrong ? `${id}-wrong` : "", note ? `${id}-note` : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="grid gap-2 py-3">
      <div className="grid grid-cols-[2.75rem_minmax(0,1fr)_7.5rem] items-center gap-3">
        <input
          type="color"
          aria-label={`Pick the ${label.toLowerCase()}`}
          value={value}
          onChange={(event) => {
            setDraft(null);
            onChange(event.target.value.toLowerCase());
          }}
          className="size-11 cursor-pointer rounded-control border-2 border-sign-ink bg-panel-white p-0.5 focus-visible:focus-ring"
        />
        <div className="grid min-w-0">
          <label htmlFor={`${id}-hex`} className="text-base font-bold">
            {label}
          </label>
          <p className="text-sm leading-snug text-timetable-grey">{help}</p>
        </div>
        <input
          id={`${id}-hex`}
          value={shown}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={typedWrong || undefined}
          aria-describedby={described || undefined}
          className="min-h-11 w-full rounded-control border-2 border-sign-ink bg-panel-white px-2.5 font-mono text-sm aria-invalid:border-signal-red focus-visible:focus-ring"
          onChange={(event) => {
            const typed = event.target.value;
            setDraft(typed);
            const hex = parseHex(typed);
            if (hex) onChange(hex);
          }}
          onBlur={() => {
            if (draft !== null && parseHex(draft)) setDraft(null);
          }}
        />
      </div>
      {typedWrong && (
        <p id={`${id}-wrong`} className="text-sm font-bold text-signal-red">
          Six hex digits after a #, like #f2b90c
        </p>
      )}
      {note && (
        <p
          id={`${id}-note`}
          className={
            note.under
              ? "border-l-4 border-signal-red pl-3 text-sm leading-snug font-bold text-signal-red"
              : "text-sm leading-snug text-timetable-grey"
          }
        >
          {note.text}
        </p>
      )}
    </div>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid">
      <h2 className="pt-5 pb-1 text-sm font-bold text-timetable-grey">
        {title}
      </h2>
      <div className="grid divide-y-2 divide-stone-ground">{children}</div>
    </section>
  );
}

const steps = ["Basket", "Delivery", "Payment"];

/** A checkout step, made only of bottega-ui components. */
function CheckoutPreview() {
  const [current, setCurrent] = useState(1);
  const last = current === steps.length - 1;

  return (
    <div className="mx-auto grid max-w-2xl gap-8 rounded-panel border-2 border-sign-ink bg-panel-white p-5 md:p-8">
      <Stepper steps={steps} current={current} label="Checkout progress" />
      <div className="grid gap-2">
        <Field label="Email" help="For the delivery updates">
          <TextInput type="email" defaultValue="ada@example.com" />
        </Field>
        <RadioGroup legend="Delivery" defaultValue="standard">
          <Radio
            value="standard"
            label="Standard"
            help="Three to five days, free"
          />
          <Radio value="next-day" label="Next day" help="Order by 8pm, £4.95" />
        </RadioGroup>
      </div>
      <div className="grid gap-1">
        <Checkbox
          label="Gift wrap"
          help="Brown paper, no plastic"
          defaultChecked
        />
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

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid content-start gap-6 rounded-panel border-2 border-sign-ink bg-panel-white p-5 md:p-6">
      <h3 className="text-xl font-extrabold tracking-[-0.02em]">{title}</h3>
      {children}
    </section>
  );
}

const timeZones = [
  { value: "Europe/London", label: "London" },
  { value: "Europe/Madrid", label: "Madrid" },
  { value: "America/New_York", label: "New York" },
];

/** Every component at once, in cards, so a change shows everywhere it lands. */
function ComponentsPreview() {
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!busy) return;
    const done = window.setTimeout(() => {
      setBusy(false);
    }, 1600);
    return () => {
      window.clearTimeout(done);
    };
  }, [busy]);

  return (
    <div className="grid items-start gap-5 xl:grid-cols-2">
      <Card title="Your order">
        <Stepper
          steps={["Basket", "Delivery", "Payment", "Done"]}
          current={2}
          label="Order progress"
        />
        <List label="Order summary" empty="Your basket is empty.">
          <ListRow title="Linen apron" detail="Ink, size M" value="£38.00" />
          <ListRow title="Brass pen" value="£24.00" />
          <ListRow title="Total" value="£62.00" />
        </List>
        <div className="flex flex-wrap gap-3">
          <Button>Edit basket</Button>
          <Button
            variant="primary"
            forward={!busy}
            loading={busy}
            onClick={() => {
              setBusy(true);
            }}
          >
            {busy ? "Paying" : "Pay £62.00"}
          </Button>
        </div>
      </Card>

      <Card title="Account">
        <Field label="Name" help="As it appears on your receipts">
          <TextInput defaultValue="Ada Lovelace" />
        </Field>
        <Field label="Time zone" help="For delivery windows">
          <Select options={timeZones} defaultValue="Europe/London" />
        </Field>
        <div className="grid gap-1">
          <Switch label="Order updates by email" defaultChecked />
          <Switch label="Monthly newsletter" />
        </div>
      </Card>

      <Card title="Feedback">
        <Field label="What could be better?" help="Up to 140 characters">
          <Textarea characterLimit={140} defaultValue="The pen arrived fast." />
        </Field>
        <CheckboxGroup legend="You can contact me by" defaultValue={["email"]}>
          <Checkbox value="email" label="Email" />
          <Checkbox value="phone" label="Phone" />
        </CheckboxGroup>
      </Card>

      <Card title="Delete account">
        <p className="text-base leading-relaxed text-timetable-grey">
          This removes your orders and addresses. It cannot be undone.
        </p>
        <RadioGroup legend="Your data" defaultValue="download">
          <Radio value="download" label="Download a copy first" />
          <Radio value="discard" label="Discard it" />
        </RadioGroup>
        <div className="flex flex-wrap gap-3">
          <Button>Keep my account</Button>
          <Button variant="destructive">Delete account</Button>
        </div>
      </Card>
    </div>
  );
}

const covers = [
  {
    title: "What tokens change",
    detail:
      "The forward colour, ink, surface and ground, the typeface, the corners of square controls, and how fast and how far things move. Every component reads them, so one line of CSS reaches every button, field and stepper in your app, and upgrades keep working.",
  },
  {
    title: "What they leave alone",
    detail:
      "Layout, sizes and spacing, the 2px border width, the greys for help text and disabled states, the red for errors, and round parts such as the switch and radio marks.",
  },
  {
    title: "When to eject instead",
    detail:
      "If a component needs to be built differently, not just coloured differently, take its source into your app and change it there, while the rest keep upgrading. A class passed in className covers smaller changes to one instance.",
  },
] as const;

/** The CSS to copy, where it goes, and what tokens can and cannot do. */
function CodeDialog({
  css,
  open,
  onClose,
}: {
  css: string;
  open: boolean;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, copy] = useCopy();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="your-css"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto max-h-[88dvh] w-[min(44rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-panel border-2 border-sign-ink bg-panel-white p-0 text-sign-ink backdrop:bg-sign-ink/55 open:flex open:flex-col"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b-2 border-sign-ink px-5 py-3">
        <h2 id="your-css" className="text-xl font-extrabold tracking-[-0.02em]">
          Your CSS
        </h2>
        <Button className="min-h-11 px-4 py-1 text-sm" onClick={onClose}>
          Close
        </Button>
      </div>
      <div className="grid min-h-0 gap-6 overflow-y-auto p-5">
        <p className="text-base leading-relaxed text-timetable-grey">
          Put it in the CSS file your app already loads, after the
          package&apos;s stylesheet. Only the tokens you changed are in it.
        </p>
        <CodeBlock code={css} label="Your token overrides" />
        <div className="flex flex-wrap items-center gap-4">
          <Button
            variant="primary"
            onClick={() => {
              copy(css);
            }}
          >
            {state === "copied" ? "Copied" : "Copy the CSS"}
          </Button>
          <p role="status" className="text-sm font-bold text-timetable-grey">
            {state === "copied" && "Copied the CSS."}
            {state === "blocked" &&
              "Copying is blocked here. Select the CSS and copy it."}
          </p>
        </div>
        <div className="grid gap-5 border-t-2 border-stone-ground pt-5">
          {covers.map((cover) => (
            <section key={cover.title} className="grid gap-1.5">
              <h3 className="text-base font-extrabold">{cover.title}</h3>
              <p className="text-sm leading-relaxed text-timetable-grey">
                {cover.detail}
              </p>
            </section>
          ))}
        </div>
      </div>
    </dialog>
  );
}

type View = "controls" | "preview";
type ControlTab = "colours" | "type" | "other";
type PreviewTab = "components" | "checkout";

const views = [
  { id: "controls", label: "Controls" },
  { id: "preview", label: "Preview" },
] as const;
const controlTabs = [
  { id: "colours", label: "Colours" },
  { id: "type", label: "Type" },
  { id: "other", label: "Corners & motion" },
] as const;
const previewTabs = [
  { id: "components", label: "Components" },
  { id: "checkout", label: "Checkout" },
] as const;

/**
 * The token editor. On wide screens the controls sit in a panel on the left
 * and the preview fills the rest; below that, one switch shows either. Only
 * the preview restyles: the rest of the site keeps the house values.
 */
export function Playground() {
  const [settings, setSettings] = useState<Settings>(houseSettings);
  // Bumped on reset so every colour field drops a half-typed value too.
  const [resets, setResets] = useState(0);
  const [view, setView] = useState<View>("controls");
  const [controlTab, setControlTab] = useState<ControlTab>("colours");
  const [previewTab, setPreviewTab] = useState<PreviewTab>("components");
  const [codeOpen, setCodeOpen] = useState(false);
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
  const label = contrastVerdict(ink, accent);
  const onSurface = contrastVerdict(ink, surface);
  const onGround = contrastVerdict(ink, ground);
  const css = overrideCss(settings);
  const changed = css.includes(":root");

  return (
    <div className="lg:grid lg:h-[calc(100dvh-72px)] lg:grid-cols-[26rem_minmax(0,1fr)]">
      <h1 className="sr-only">Make it yours</h1>
      <div className="sticky top-0 z-20 border-b-2 border-sign-ink bg-stone-ground p-2 lg:hidden">
        <Tabs
          label="Show"
          tabs={views}
          selected={view}
          onSelect={setView}
          panel={view === "controls" ? "editor-controls" : "editor-preview"}
          className="grid grid-cols-2"
          tabClassName="min-h-11"
        />
      </div>

      <section
        id="editor-controls"
        aria-label="Controls"
        className={`${view === "controls" ? "flex" : "hidden"} min-h-0 flex-col border-sign-ink bg-panel-white lg:flex lg:border-r-2`}
      >
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b-2 border-sign-ink px-5 py-4">
          <p
            aria-hidden="true"
            className="text-2xl font-extrabold tracking-[-0.03em]"
          >
            Make it yours
          </p>
          <div className="flex gap-2">
            <Button
              className="min-h-11 px-4 py-1 text-sm"
              disabled={!changed}
              onClick={() => {
                setSettings(houseSettings);
                setResets((count) => count + 1);
              }}
            >
              Reset
            </Button>
            <Button
              variant="primary"
              className="min-h-11 px-4 py-1 text-sm"
              onClick={() => {
                setCodeOpen(true);
              }}
            >
              Get the CSS
            </Button>
          </div>
        </div>

        <div className="shrink-0 border-b-2 border-stone-ground bg-stone-ground/60 px-4 py-2">
          <Tabs
            label="Tokens"
            tabs={controlTabs}
            selected={controlTab}
            onSelect={setControlTab}
            panel="editor-tokens"
          />
        </div>

        <div
          id="editor-tokens"
          role="tabpanel"
          className="min-h-0 flex-1 px-5 pb-28 sm:pb-10 lg:overflow-y-auto"
        >
          <p className="pt-4 text-sm font-bold text-timetable-grey lg:hidden">
            Only the preview restyles. Your changes show on the Preview tab.
          </p>
          {controlTab === "colours" && (
            <>
              <Group title="Forward">
                <ColourRow
                  key={`accent-${String(resets)}`}
                  label="Forward colour"
                  help="The one forward action, and progress"
                  value={accent}
                  onChange={(value) => {
                    setColour("--color-line-yellow", value);
                  }}
                  note={{
                    under: !label.passes,
                    text: label.passes
                      ? `Ink labels on it: ${label.ratio}.`
                      : `Ink labels on it are ${label.ratio}, under the 4.5:1 text needs. Pick a lighter or darker colour, or change the ink.`,
                  }}
                />
              </Group>
              <Group title="Ink">
                <ColourRow
                  key={`ink-${String(resets)}`}
                  label="Ink"
                  help="Text, borders, checked fills, focus"
                  value={ink}
                  onChange={(value) => {
                    setColour("--color-sign-ink", value);
                  }}
                  note={
                    onSurface.passes
                      ? undefined
                      : {
                          under: true,
                          text: `Ink on the surface is ${onSurface.ratio}, under the 4.5:1 text needs.`,
                        }
                  }
                />
              </Group>
              <Group title="Surfaces">
                <ColourRow
                  key={`surface-${String(resets)}`}
                  label="Surface"
                  help="The fill inside every control"
                  value={surface}
                  onChange={(value) => {
                    setColour("--color-panel-white", value);
                  }}
                />
                <ColourRow
                  key={`ground-${String(resets)}`}
                  label="Ground"
                  help="The page behind, and hover fills"
                  value={ground}
                  onChange={(value) => {
                    setColour("--color-stone-ground", value);
                  }}
                  note={
                    onGround.passes
                      ? undefined
                      : {
                          under: true,
                          text: `Ink on the ground is ${onGround.ratio}, under the 4.5:1 text needs.`,
                        }
                  }
                />
              </Group>
            </>
          )}

          {controlTab === "type" && (
            <div className="pt-5">
              <RadioGroup
                legend="Typeface"
                help="Every component reads one family"
                value={settings.typeface}
                onValueChange={(value) => {
                  const face = typefaces.find((each) => each.value === value);
                  if (face) {
                    setSettings((now) => ({ ...now, typeface: face.value }));
                  }
                }}
              >
                {typefaces.map((face) => (
                  <Radio
                    key={face.value}
                    value={face.value}
                    label={face.label}
                  />
                ))}
              </RadioGroup>
            </div>
          )}

          {controlTab === "other" && (
            <div className="grid gap-8 pt-5">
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
                  <Radio
                    key={corner.value}
                    value={corner.value}
                    label={corner.label}
                  />
                ))}
              </RadioGroup>
              <RadioGroup
                legend="Motion"
                help="If your system asks for reduced motion, the components already keep still."
                value={settings.motion}
                onValueChange={(value) => {
                  if (
                    value === "house" ||
                    value === "calmer" ||
                    value === "off"
                  ) {
                    setSettings((now) => ({ ...now, motion: value as Motion }));
                  }
                }}
              >
                <Radio
                  value="house"
                  label="House"
                  help="Depart, travel, arrive"
                />
                <Radio
                  value="calmer"
                  label="Calmer"
                  help="Slower, and no overshoot"
                />
                <Radio value="off" label="Off" help="Every change is instant" />
              </RadioGroup>
            </div>
          )}
        </div>
      </section>

      <section
        id="editor-preview"
        aria-label="Preview"
        className={`${view === "preview" ? "flex" : "hidden"} min-h-0 flex-col lg:flex`}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b-2 border-sign-ink bg-panel-white px-4 py-2">
          <Tabs
            label="Preview"
            tabs={previewTabs}
            selected={previewTab}
            onSelect={setPreviewTab}
            panel="editor-scene"
          />
          <p className="hidden text-sm font-bold text-timetable-grey md:block">
            Only the preview restyles
          </p>
        </div>
        <div
          id="editor-scene"
          role="tabpanel"
          aria-label="Preview"
          data-token-scope=""
          style={previewProperties(settings) as CSSProperties}
          className="min-h-0 flex-1 bg-stone-ground p-4 pb-28 font-house text-sign-ink sm:pb-4 md:p-8 lg:overflow-y-auto"
        >
          <h2 className="sr-only">
            {previewTab === "components" ? "Components" : "Checkout"}
          </h2>
          {previewTab === "components" ? (
            <ComponentsPreview />
          ) : (
            <CheckoutPreview />
          )}
        </div>
      </section>

      <CodeDialog
        css={css}
        open={codeOpen}
        onClose={() => {
          setCodeOpen(false);
        }}
      />
    </div>
  );
}
