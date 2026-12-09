// PROTOTYPE round 4, throw away. The job ticket that hangs beside the piece
// on the bench. It belongs to the workshop, so it keeps its own paper and
// type whatever look the piece is in, and it lists what the look is made
// of: the theme's own values, nothing else.
import { looks } from "./looks";

const house = {
  page: "#ecece6",
  panel: "#ffffff",
  ink: "#171715",
  primary: "#f2b90c",
};
const faces: Record<string, string> = {
  house: "Schibsted Grotesk",
  night: "JetBrains Mono",
  maison: "Fraunces",
  bloom: "Nunito",
};
const pieces: Record<string, { piece: string; parts: string }> = {
  house: { piece: "A ticket desk", parts: "Stepper, Radio, Switch, Button" },
  night: { piece: "A radio app", parts: "Tabs, List, Switch, Button" },
  maison: {
    piece: "A table booking",
    parts: "Field, Select, Radio, Button",
  },
  bloom: { piece: "A habit tracker", parts: "Stepper, Checkbox, Switch" },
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

function Row({
  label,
  stack = false,
  children,
}: {
  label: string;
  stack?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={stack ? "ws-row ws-row--stack" : "ws-row"}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function JobTicket({
  index,
  version,
  tests,
}: {
  index: number;
  version: string;
  tests: number;
}) {
  const look = looks[index];
  const materials = materialsOf(index);
  const made = pieces[look.key];
  const radius = look.theme.border?.radius ?? 4;

  return (
    <div className="ws-hang" key={look.key}>
      <span aria-hidden="true" className="ws-string" />
      <div className="ws-ticket">
        <div className="ws-ticket-in">
          <span aria-hidden="true" className="ws-hole" />
          <p className="ws-ticket-head">
            <span>Job ticket</span>
            <span className="ws-no">No. 0{index + 1}</span>
          </p>
          <dl>
            <Row label="Client">
              {look.name === "House" ? "The house" : look.name}
            </Row>
            <Row label="Piece">{made.piece}</Row>
            <Row label="Parts">{made.parts}</Row>
            <Row label="Paint" stack>
              <span className="ws-paints">
                {Object.entries(materials).map(([name, colour]) => (
                  <span key={name} className="ws-paint">
                    <i style={{ background: colour }} />
                    {colour}
                  </span>
                ))}
              </span>
            </Row>
            <Row label="Type">{faces[look.key]}</Row>
            <Row label="Corners">{radius}px</Row>
            <Row label="By hand">Nothing reworked</Row>
          </dl>
          <svg
            className="ws-stamp"
            viewBox="0 0 140 140"
            role="img"
            aria-label={`Inspected: ${String(tests)} browser tests, version ${version}`}
          >
            <defs>
              <path
                id="ws-ring"
                d="M70 70 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0"
              />
            </defs>
            <circle cx="70" cy="70" r="66" />
            <circle cx="70" cy="70" r="38" />
            <text className="ws-stamp-ring">
              <textPath href="#ws-ring">
                INSPECTED IN A REAL BROWSER · {tests} TESTS ·
              </textPath>
            </text>
            <text x="70" y="66" textAnchor="middle" className="ws-stamp-big">
              PASS
            </text>
            <text x="70" y="84" textAnchor="middle" className="ws-stamp-small">
              v{version}
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
