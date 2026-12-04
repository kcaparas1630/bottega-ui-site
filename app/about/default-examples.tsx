import type { CSSProperties, ReactNode } from "react";

/**
 * The pictures beside the default side of the story, drawn in the same
 * generated look as the page around them: glass cards, soft shadows and one
 * accent colour.
 *
 * Each picture is a `data-example`. The page's motion plays it once when its
 * screen arrives; the styles for that are in globals.css. A `data-piece`
 * rises in, `--i` steps later than the first, and `data-piece="pop"` pops in.
 */

/** Custom properties for one piece of a picture. */
function at(properties: Record<`--${string}`, string | number>) {
  return properties as CSSProperties;
}

function Glass({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-white bg-white/70 shadow-[0_8px_30px_rgba(24,24,27,0.08)] backdrop-blur ${className}`}
    >
      {children}
    </div>
  );
}

function Example({ children }: { children: ReactNode }) {
  return (
    <div data-enter data-example className="mx-auto w-full max-w-md text-left">
      {children}
    </div>
  );
}

/** How long a site took before and after: one long bar and one very short one. */
export function TimeExample() {
  const rows: {
    label: string;
    time: string;
    fill: string;
    bar: Record<`--${string}`, string>;
  }[] = [
    // The first bar fills slowly and the second in a blink, after it: the
    // two durations are the point, so they sit outside the motion scale.
    {
      label: "By hand",
      time: "Weeks",
      fill: "bg-[#a1a1aa]",
      bar: { "--w": "100%", "--fill": "1200ms", "--wait": "200ms" },
    },
    {
      label: "With AI",
      time: "Under an hour",
      fill: "bg-linear-to-r from-[#2563eb] to-[#7c3aed]",
      bar: { "--w": "4%", "--fill": "150ms", "--wait": "1450ms" },
    },
  ];

  return (
    <Example>
      <div data-piece>
        <Glass className="grid gap-4 p-4 md:p-5">
          {rows.map((row, index) => (
            <div
              key={row.label}
              data-piece
              style={at({ "--i": 1 + index * 2 })}
              className="grid gap-1.5"
            >
              <p className="flex justify-between text-sm">
                <span className="font-semibold">{row.label}</span>
                <span className="text-[#52525b]">{row.time}</span>
              </p>
              <div className="h-2.5 rounded-full bg-[#f4f4f5]">
                <div
                  style={at(row.bar)}
                  className={`ex-fill h-full rounded-full ${row.fill}`}
                />
              </div>
            </div>
          ))}
        </Glass>
      </div>
    </Example>
  );
}

/** One generated site in miniature: pill, headline, two buttons, three cards. */
function MiniSite({ accent, order }: { accent: string; order: number }) {
  return (
    <div data-piece style={at({ "--i": order * 2 })}>
      <Glass className="grid justify-items-center gap-1.5 p-2 md:gap-2 md:p-3">
        <span
          className="h-1.5 w-8 rounded-full opacity-40"
          style={{ background: accent }}
        />
        <span className="h-2 w-full rounded-full bg-[#18181b]" />
        <span className="h-2 w-2/3 rounded-full bg-[#18181b]" />
        <span className="mt-0.5 flex gap-1">
          <span
            className="h-2.5 w-6 rounded-[4px]"
            style={{ background: accent }}
          />
          <span className="h-2.5 w-6 rounded-[4px] border border-[#d4d4d8]" />
        </span>
        <span className="mt-1 grid w-full grid-cols-3 gap-1">
          {[0, 1, 2].map((card) => (
            <span
              key={card}
              className="grid gap-1 rounded-md border border-[#e4e4e7] bg-white p-1"
            >
              <span
                className="size-2.5 rounded-[3px] opacity-70"
                style={{ background: accent }}
              />
              <span className="h-1 rounded-full bg-[#e4e4e7]" />
            </span>
          ))}
        </span>
      </Glass>
    </div>
  );
}

/** Three sites that differ only in their accent colour. */
export function SameSitesExample() {
  return (
    <Example>
      <div aria-hidden="true" className="grid grid-cols-3 gap-2.5 md:gap-4">
        <MiniSite accent="#2563eb" order={0} />
        <MiniSite accent="#7c3aed" order={1} />
        <MiniSite accent="#0d9488" order={2} />
      </div>
    </Example>
  );
}

/** The three parts the story names, each labelled as what it is. */
export function PartsExample() {
  return (
    <Example>
      <div aria-hidden="true" className="grid justify-items-center gap-3">
        <span
          data-piece="pop"
          className="rounded-full border border-[#e4e4e7] bg-white/70 px-3 py-1 text-[13px] font-medium text-[#3f3f46] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
        >
          The pill
        </span>
        <span className="flex gap-2">
          <span
            data-piece
            style={at({ "--i": 2 })}
            className="rounded-xl bg-[#2563eb] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.35)]"
          >
            Button
          </span>
          <span
            data-piece
            style={at({ "--i": 3 })}
            className="rounded-xl border border-[#e4e4e7] bg-white/80 px-4 py-2 text-[13px] font-semibold"
          >
            Button
          </span>
        </span>
        <span className="grid w-full max-w-xs grid-cols-3 gap-2">
          {[0, 1, 2].map((card) => (
            <span key={card} data-piece style={at({ "--i": 5 + card })}>
              <Glass className="grid gap-1.5 p-2.5">
                <span className="size-6 rounded-lg bg-linear-to-br from-[#eef2ff] to-[#ede9fe]" />
                <span className="text-[13px] font-semibold">Card</span>
              </Glass>
            </span>
          ))}
        </span>
      </div>
    </Example>
  );
}

/**
 * A list item's box. A done one fills and then draws its tick, `wait`
 * milliseconds after its picture starts.
 */
function Tick({ done, wait = 0 }: { done: boolean; wait?: number }) {
  if (!done) {
    return (
      <span
        aria-hidden="true"
        className="size-5 shrink-0 rounded-md border border-[#d4d4d8] bg-white"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      style={at({ "--wait": `${String(wait)}ms` })}
      className="ex-check grid size-5 shrink-0 place-items-center rounded-md border border-[#2563eb] bg-[#2563eb] text-white"
    >
      <svg
        viewBox="0 0 12 12"
        className="size-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="m2.500 6.500 2.500 2.500 4.500-5.500" />
      </svg>
    </span>
  );
}

/** The hard parts as a list nobody has ticked. */
export function HardPartsExample() {
  const parts = [
    "Works with a keyboard",
    "Works on a phone",
    "Loads quickly",
    "Makes sense to a first-time visitor",
  ];

  return (
    <Example>
      <div data-piece>
        <Glass className="p-4 md:p-5">
          <ul className="grid gap-2.5">
            {parts.map((part, index) => (
              <li
                key={part}
                data-piece
                style={at({ "--i": 1 + index })}
                className="flex items-center gap-3 text-[15px]"
              >
                <Tick done={false} />
                {part}
                <span className="sr-only"> (not done)</span>
              </li>
            ))}
          </ul>
        </Glass>
      </div>
    </Example>
  );
}

/** The same list ticked off by hand, on one project and again on the next. */
export function ByHandExample() {
  const parts = ["Keyboard", "Phone", "Speed", "New visitors"];

  return (
    <Example>
      <div className="grid grid-cols-2 gap-2.5 md:gap-4">
        {["One project", "The next"].map((project, card) => (
          <div key={project} data-piece style={at({ "--i": card * 2 })}>
            <Glass className="grid gap-2.5 p-3 md:p-4">
              <p className="text-[13px] font-semibold text-[#52525b]">
                {project}
              </p>
              <ul className="grid gap-2">
                {parts.map((part, index) => (
                  <li key={part} className="flex items-center gap-2 text-sm">
                    {/* One list is ticked top to bottom, then the next. */}
                    <Tick done wait={350 + card * 550 + index * 80} />
                    {part}
                    <span className="sr-only"> (done by hand)</span>
                  </li>
                ))}
              </ul>
            </Glass>
          </div>
        ))}
      </div>
    </Example>
  );
}
