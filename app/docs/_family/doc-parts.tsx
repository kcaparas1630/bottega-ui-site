import Link from "next/link";
import type { ReactNode } from "react";
import {
  familyHref,
  familyOf,
  neighboursOf,
  type FamilySlug,
} from "../families";

/*
 * The parts every family page is made of. Nothing here holds state, so the
 * server pages and the client specimen files can both use them.
 */

const link =
  "font-bold text-sign-ink underline decoration-2 underline-offset-4";

const sectionHeading =
  "text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-extrabold tracking-[-0.03em] text-balance";

/** A family page: its title and intro, its sections, then the way on. */
export function FamilyPage({
  slug,
  intro,
  children,
}: {
  slug: FamilySlug;
  intro: ReactNode;
  children: ReactNode;
}) {
  const family = familyOf(slug);
  const { previous, next } = neighboursOf(slug);

  return (
    <div className="grid max-w-[52rem] gap-16">
      <header className="grid gap-6">
        <h1 className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
          {family.name}
        </h1>
        <div className="grid max-w-[70ch] gap-4 text-xl leading-relaxed font-medium text-timetable-grey">
          {intro}
        </div>
      </header>

      {children}

      <nav
        aria-label="Next and previous families"
        className="grid gap-4 border-t-2 border-sign-ink pt-8 text-lg font-medium text-timetable-grey sm:grid-cols-2"
      >
        {previous ? (
          <p>
            Previous:{" "}
            <Link href={familyHref(previous.slug)} className={link}>
              {previous.name}
            </Link>
          </p>
        ) : (
          <p>
            Previous:{" "}
            <Link href="/docs" className={link}>
              Getting started
            </Link>
          </p>
        )}
        {next && (
          <p className="sm:text-right">
            Next:{" "}
            <Link href={familyHref(next.slug)} className={link}>
              {next.name}
            </Link>
          </p>
        )}
      </nav>
    </div>
  );
}

export function DocSection({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-6 border-t-2 border-sign-ink pt-8"
    >
      <h2 id={id} className={sectionHeading}>
        {heading}
      </h2>
      {children}
    </section>
  );
}

/** Running text, held to a reading measure. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="grid max-w-[70ch] gap-4 text-lg leading-relaxed font-medium text-timetable-grey">
      {children}
    </div>
  );
}

/** A name from the code, set in the code face inside running text. */
export function Code({ children }: { children: ReactNode }) {
  return <code className="font-mono text-[0.9em] text-sign-ink">{children}</code>;
}

/** The live states of a family, one under the other. */
export function Specimens({ children }: { children: ReactNode }) {
  return <ul className="grid border-b-2 border-disabled-fill">{children}</ul>;
}

/**
 * One state, live. The component sits on the stone ground, as the package's
 * own screenshots draw it, held to the width a host app would give it.
 */
export function Specimen({
  name,
  note,
  width = "narrow",
  level = 3,
  children,
}: {
  name: string;
  note?: ReactNode;
  width?: "narrow" | "wide";
  /** 4 when the states sit under a heading for each component. */
  level?: 3 | 4;
  children: ReactNode;
}) {
  const Heading = level === 4 ? "h4" : "h3";

  return (
    <li className="grid gap-5 border-t-2 border-disabled-fill py-8">
      <div className="grid max-w-[70ch] gap-1">
        <Heading className="text-xl leading-tight font-extrabold">
          {name}
        </Heading>
        {note && (
          <p className="text-base leading-relaxed font-medium text-timetable-grey">
            {note}
          </p>
        )}
      </div>
      <div className={width === "wide" ? "max-w-[46rem]" : "max-w-80"}>
        {children}
      </div>
    </li>
  );
}

export type Prop = {
  name: string;
  type: string;
  description: ReactNode;
};

/** A component's props, taken from the package's type declarations. */
export function PropsTable({
  component,
  props,
  note,
}: {
  component: string;
  props: readonly Prop[];
  note?: ReactNode;
}) {
  const id = `props-${component.toLowerCase()}`;

  return (
    <div className="grid gap-4">
      <h3 id={id} className="text-2xl leading-tight font-extrabold">
        {component}
      </h3>
      {note && (
        <p className="max-w-[70ch] text-lg leading-relaxed font-medium text-timetable-grey">
          {note}
        </p>
      )}
      <div
        role="region"
        aria-labelledby={id}
        tabIndex={0}
        className="overflow-x-auto rounded-control focus-visible:focus-ring"
      >
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-sign-ink text-[15px] font-bold">
              <th scope="col" className="py-3 pr-6">
                Name
              </th>
              <th scope="col" className="py-3 pr-6">
                Type
              </th>
              <th scope="col" className="py-3">
                What it does
              </th>
            </tr>
          </thead>
          <tbody>
            {props.map((prop) => (
              <tr
                key={prop.name}
                className="border-b-2 border-disabled-fill align-top"
              >
                <th
                  scope="row"
                  className="py-4 pr-6 font-mono text-[15px] font-normal whitespace-nowrap text-sign-ink"
                >
                  {prop.name}
                </th>
                <td className="max-w-[16rem] py-4 pr-6 font-mono text-[15px] break-words text-sign-ink">
                  {prop.type}
                </td>
                <td className="py-4 text-base leading-relaxed font-medium text-timetable-grey">
                  {prop.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export type KeyRow = {
  keys: readonly string[];
  does: ReactNode;
};

/** What each key does, as the package's own tests check it. */
export function KeyboardTable({ rows }: { rows: readonly KeyRow[] }) {
  return (
    <table className="w-full max-w-[70ch] border-collapse text-left">
      <thead>
        <tr className="border-b-2 border-sign-ink text-[15px] font-bold">
          <th scope="col" className="w-40 py-3 pr-6">
            Key
          </th>
          <th scope="col" className="py-3">
            What it does
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr
            key={index}
            className="border-b-2 border-disabled-fill align-top"
          >
            <th scope="row" className="py-4 pr-6 font-normal">
              <span className="flex flex-wrap gap-2">
                {row.keys.map((key) => (
                  <kbd
                    key={key}
                    className="rounded-tag bg-panel-white px-2 py-0.5 font-mono text-[15px] whitespace-nowrap text-sign-ink"
                  >
                    {key}
                  </kbd>
                ))}
              </span>
            </th>
            <td className="py-4 text-base leading-relaxed font-medium text-timetable-grey">
              {row.does}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** The sentence that sends the visitor to the live states for hover, focus and press. */
export function TryIt({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[70ch] text-lg leading-relaxed font-bold text-sign-ink">
      {children}
    </p>
  );
}
