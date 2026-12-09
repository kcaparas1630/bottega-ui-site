"use client";

// PROTOTYPE round 5, throw away. The job ticket as a flat order form. It is
// workshop property, so its paper and type never change with the look. Its
// fields list what the look is made of: the theme's own values.
import { useEffect, useId, useRef, useState } from "react";
import { useJob } from "./job";
import { looks } from "./looks";

const house = {
  page: "#ecece6",
  panel: "#ffffff",
  ink: "#171715",
  primary: "#f2b90c",
};
export const faces: Record<string, string> = {
  house: "Schibsted Grotesk",
  night: "JetBrains Mono",
  maison: "Fraunces",
  bloom: "Nunito",
};
export const pieces: Record<string, string> = {
  house: "A ticket desk",
  night: "A radio app",
  maison: "A table booking",
  bloom: "A habit tracker",
};

export function materialsOf(index: number) {
  const { theme } = looks[index];

  return {
    page: theme.background?.page ?? house.page,
    panel: theme.background?.panel ?? house.panel,
    ink: theme.text?.colour ?? house.ink,
    primary: theme.colours?.primary ?? house.primary,
  };
}

export function clientOf(index: number) {
  const { name } = looks[index];

  return name === "House" ? "The house" : name;
}

export function Paints({ index }: { index: number }) {
  return (
    <span aria-hidden="true" className="ws-paints">
      {Object.entries(materialsOf(index)).map(([name, colour]) => (
        <i key={name} style={{ background: colour }} />
      ))}
    </span>
  );
}

export function Stamp({
  word,
  ring,
  small,
  label,
  className = "",
}: {
  word: string;
  ring: string;
  small: string;
  label: string;
  className?: string;
}) {
  const id = useId();

  return (
    <svg
      className={`ws-stamp ${className}`}
      viewBox="0 0 140 140"
      role="img"
      aria-label={label}
    >
      <defs>
        <path
          id={id}
          d="M70 70 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0"
        />
      </defs>
      <circle cx="70" cy="70" r="66" />
      <circle cx="70" cy="70" r="38" />
      <text className="ws-stamp-ring">
        <textPath href={`#${id}`}>{ring}</textPath>
      </text>
      <text
        x="70"
        y="68"
        textAnchor="middle"
        className="ws-stamp-big"
        textLength={word.length > 5 ? 62 : undefined}
        lengthAdjust="spacingAndGlyphs"
      >
        {word}
      </text>
      <text x="70" y="85" textAnchor="middle" className="ws-stamp-small">
        {small}
      </text>
    </svg>
  );
}

// The line that follows the job down the page.
export function JobLine({ note }: { note: string }) {
  const job = useJob();

  return (
    <p className="ws-jobline">
      <span className="ws-jobline-no">Job No. 0{job + 1}</span>
      <span>{clientOf(job)}</span>
      <Paints index={job} />
      <span>{note}</span>
    </p>
  );
}

// A station's stamp lands when the job reaches it.
export function StationStamp(props: {
  word: string;
  ring: string;
  small: string;
  label: string;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLanded(true);
          watch.disconnect();
        }
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    watch.observe(el);

    return () => {
      watch.disconnect();
    };
  }, []);

  return (
    <div ref={slot} className="ws-slot" data-landed={landed ? "" : undefined}>
      <Stamp {...props} />
    </div>
  );
}
