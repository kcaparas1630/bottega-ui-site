import type { ReactNode } from "react";

const timeRows = [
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
] as const;

const handChecks = ["Keyboard", "Phone", "Speed", "New visitors"];

const projects = ["One project", "The next"];

const firstTickWait = 350;
const nextProjectWait = 550;
const nextTickWait = 80;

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

export function TimeExample() {
  return (
    <Example>
      <div data-piece>
        <Glass className="grid gap-4 p-4 md:p-5">
          {timeRows.map((row, index) => (
            <div
              key={row.label}
              data-piece
              style={{ "--i": 1 + index * 2 }}
              className="grid gap-1.5"
            >
              <p className="flex justify-between text-sm">
                <span className="font-semibold">{row.label}</span>
                <span className="text-[#52525b]">{row.time}</span>
              </p>
              <div className="h-2.5 rounded-full bg-[#f4f4f5]">
                <div
                  style={row.bar}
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

function MiniSite({ accent, order }: { accent: string; order: number }) {
  return (
    <div data-piece style={{ "--i": order * 2 }}>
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

function Tick({ wait }: { wait: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ "--wait": `${String(wait)}ms` }}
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

export function ByHandExample() {
  return (
    <Example>
      <div className="grid grid-cols-2 gap-2.5 md:gap-4">
        {projects.map((project, card) => (
          <div key={project} data-piece style={{ "--i": card * 2 }}>
            <Glass className="grid gap-2.5 p-3 md:p-4">
              <p className="text-[13px] font-semibold text-[#52525b]">
                {project}
              </p>
              <ul className="grid gap-2">
                {handChecks.map((check, index) => (
                  <li key={check} className="flex items-center gap-2 text-sm">
                    <Tick
                      wait={
                        firstTickWait +
                        card * nextProjectWait +
                        index * nextTickWait
                      }
                    />
                    {check}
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
