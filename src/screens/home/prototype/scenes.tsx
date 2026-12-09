"use client";

// PROTOTYPE round 3, throw away. Three small apps, each built from the
// package's components as they ship. The layout and the type around them
// are the host's, which is the point: the look is whoever installs it.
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
  Tabs,
  TextInput,
} from "bottega-ui";
import { useState } from "react";

const queue = [
  { title: "Salt Line", detail: "Marée Basse", value: "4:12" },
  { title: "Harbour Lights", detail: "Nine Knots", value: "3:48" },
  { title: "Slow Ferry", detail: "Odile Brandt", value: "5:03" },
];
const saved = [
  { title: "Night Swim", detail: "Coast Road", value: "6:20" },
  { title: "Pier 4", detail: "Marée Basse", value: "2:57" },
];

function Tracks({ tracks }: { tracks: typeof queue }) {
  const [playing, setPlaying] = useState(tracks[0].title);

  return (
    <List label="Tracks" empty="Nothing queued">
      {tracks.map((track) => (
        <ListRow
          key={track.title}
          title={track.title}
          detail={track.detail}
          value={track.value}
          selected={playing === track.title}
          action={
            playing === track.title ? undefined : (
              <Button
                onClick={() => {
                  setPlaying(track.title);
                }}
              >
                Play
              </Button>
            )
          }
        />
      ))}
    </List>
  );
}

export function NightScene() {
  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
      <div className="grid content-between gap-6">
        <div className="grid gap-3">
          <p className="text-sm font-bold tracking-[0.2em] text-line-yellow uppercase">
            On air · 104.6
          </p>
          <p className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.9] font-extrabold tracking-[-0.04em] uppercase">
            Low
            <br />
            Tide
            <br />
            FM
          </p>
        </div>
        <div aria-hidden="true" className="proto-eq">
          {Array.from({ length: 14 }, (_, bar) => (
            <span
              key={bar}
              style={{ animationDelay: `${String(bar * -137)}ms` }}
            />
          ))}
        </div>
      </div>
      <div className="grid content-start gap-6">
        <Tabs
          label="Tracks"
          defaultValue="queue"
          tabs={[
            {
              value: "queue",
              label: "Queue",
              panel: <Tracks tracks={queue} />,
            },
            {
              value: "saved",
              label: "Saved",
              panel: <Tracks tracks={saved} />,
            },
          ]}
        />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Switch label="Crossfade" defaultChecked />
          <Button variant="primary" forward>
            Tune in
          </Button>
        </div>
      </div>
    </div>
  );
}

const parties = [
  { value: "2", label: "Two" },
  { value: "4", label: "Four" },
  { value: "6", label: "Six" },
];

export function MaisonScene() {
  const [party, setParty] = useState("2");

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
      <div className="grid content-between gap-6">
        <p className="text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.03em] italic">
          Dinner,
          <br />
          Thursday.
        </p>
        <p className="max-w-[18rem] border-t-2 border-ink-edge pt-4 text-base leading-relaxed text-timetable-grey">
          Maison Verte, 14 rue des Carmes. Four courses, one sitting, no menu
          until you sit down.
        </p>
      </div>
      <form
        className="grid content-start gap-5"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <div className="grid gap-x-5 gap-y-1 sm:grid-cols-2">
          <Field label="Name" help="For the table">
            <TextInput defaultValue="Odile Brandt" />
          </Field>
          <Field label="Guests" help="Up to six">
            <Select
              options={parties}
              value={party}
              onValueChange={(next) => {
                setParty(next ?? party);
              }}
            />
          </Field>
        </div>
        <RadioGroup legend="Sitting" defaultValue="2030">
          <Radio value="1900" label="19:00" help="Two tables left" />
          <Radio value="2030" label="20:30" help="By the window" />
        </RadioGroup>
        <Checkbox label="A table on the terrace" help="Weather allowing" />
        <Button type="submit" variant="primary" forward className="w-fit">
          Reserve the table
        </Button>
      </form>
    </div>
  );
}

const parts = ["Morning", "Noon", "Night"];
const habits = ["water", "walk", "read"];

export function BloomScene() {
  const [done, setDone] = useState(["water", "walk"]);
  const [part, setPart] = useState(1);
  const share = done.length / habits.length;

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
      <div className="grid content-between gap-6">
        <p className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.95] font-extrabold tracking-[-0.03em]">
          Good
          <br />
          afternoon,
          <br />
          Ada.
        </p>
        <div className="flex items-center gap-5">
          <div
            aria-hidden="true"
            className="proto-ring"
            style={{ "--share": share } as React.CSSProperties}
          />
          <p className="text-lg leading-snug font-bold">
            {done.length} of {habits.length}
            <br />
            <span className="text-timetable-grey">done today</span>
          </p>
        </div>
      </div>
      <div className="grid content-start gap-7">
        <Stepper steps={parts} current={part} label="Part of the day" />
        <CheckboxGroup
          legend="Today"
          allValues={habits}
          value={done}
          onValueChange={setDone}
        >
          <Checkbox selectsAll label="Everything" />
          <Checkbox value="water" label="Two litres of water" />
          <Checkbox value="walk" label="A walk outside" />
          <Checkbox value="read" label="Twenty pages" />
        </CheckboxGroup>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Switch label="Remind me at nine" defaultChecked />
          <Button
            variant="primary"
            forward
            onClick={() => {
              setPart((part + 1) % parts.length);
            }}
          >
            Next part
          </Button>
        </div>
      </div>
    </div>
  );
}
