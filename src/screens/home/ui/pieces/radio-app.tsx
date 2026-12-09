"use client";

import { Button, List, ListRow, Switch, Tabs } from "bottega-ui";
import { useState } from "react";

type Track = { title: string; artist: string; length: string };

const queue: readonly Track[] = [
  { title: "Salt Line", artist: "Marée Basse", length: "4:12" },
  { title: "Harbour Lights", artist: "Nine Knots", length: "3:48" },
  { title: "Slow Ferry", artist: "Odile Brandt", length: "5:03" },
];

const saved: readonly Track[] = [
  { title: "Night Swim", artist: "Coast Road", length: "6:20" },
  { title: "Pier 4", artist: "Marée Basse", length: "2:57" },
];

const levelBars = 14;

function Tracks({ tracks }: { tracks: readonly Track[] }) {
  const [playing, setPlaying] = useState(tracks[0].title);

  return (
    <List label="Tracks" empty="Nothing queued">
      {tracks.map((track) => (
        <ListRow
          key={track.title}
          title={track.title}
          detail={track.artist}
          value={track.length}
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

export function RadioApp() {
  const [tuned, setTuned] = useState(false);

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
      <div className="grid content-between gap-6">
        <div className="grid gap-3">
          <p className="text-base font-bold text-line-yellow">On air, 104.6</p>
          <p className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
            Low
            <br />
            Tide
            <br />
            FM
          </p>
        </div>
        <div aria-hidden="true" className="radio-levels">
          {Array.from({ length: levelBars }, (_, bar) => (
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
          <Button
            variant="primary"
            forward={!tuned}
            onClick={() => {
              setTuned(!tuned);
            }}
          >
            {tuned ? "Listening. Stop" : "Tune in"}
          </Button>
        </div>
      </div>
    </div>
  );
}
