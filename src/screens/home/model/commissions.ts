import { type Theme, themeVariables } from "bottega-ui/tokens";

export type CommissionKey = "house" | "radio" | "booking" | "habits";

const house = {
  page: "#ecece6",
  panel: "#ffffff",
  ink: "#171715",
  primary: "#f2b90c",
  corners: 4,
  type: "Schibsted Grotesk",
  face: '"Schibsted Grotesk", system-ui, sans-serif',
};

const fontFamilies = {
  mono: "var(--commission-mono), ui-monospace, Menlo, monospace",
  serif: "var(--commission-serif), Georgia, serif",
  round: "var(--commission-round), ui-rounded, system-ui, sans-serif",
};

const orders: {
  key: CommissionKey;
  client: string;
  piece: string;
  type: string;
  theme: Theme;
}[] = [
  {
    key: "house",
    client: "The house",
    piece: "A ticket desk",
    type: house.type,
    theme: {},
  },
  {
    key: "radio",
    client: "Low Tide FM",
    piece: "A radio app",
    type: "JetBrains Mono",
    theme: {
      text: { colour: "#f4f1ff", mutedColour: "#a79fc4", fontFamily: "mono" },
      background: { page: "#0d0b14", panel: "#17132a" },
      border: { colour: "#c8ff3d", radius: 0 },
      colours: { primary: "#c8ff3d", error: "#ff6b6b" },
    },
  },
  {
    key: "booking",
    client: "Maison Verte",
    piece: "A table booking",
    type: "Fraunces",
    theme: {
      text: { colour: "#2a1512", mutedColour: "#6b4f48", fontFamily: "serif" },
      background: { page: "#f3e9dc", panel: "#fffaf2" },
      border: { colour: "#2a1512", radius: 0 },
      colours: { primary: "#b3261e", error: "#8a1a12" },
    },
  },
  {
    key: "habits",
    client: "Bloom",
    piece: "A habit tracker",
    type: "Nunito",
    theme: {
      text: { colour: "#2b2350", mutedColour: "#5f578f", fontFamily: "round" },
      background: { page: "#e6e0ff", panel: "#ffffff" },
      border: { colour: "#2b2350", radius: 8 },
      colours: { primary: "#6c4cff", error: "#c2255c" },
    },
  },
];

function variablesOf(key: CommissionKey, theme: Theme) {
  const result = themeVariables(theme, { fontFamilies });

  if (!result.accepted) {
    throw new Error(`The ${key} commission's theme was refused.`);
  }

  return result.variables;
}

export const commissions = orders.map((order) => {
  const variables = variablesOf(order.key, order.theme);

  return {
    ...order,
    variables,
    face: variables["--font-house"] ?? house.face,
  };
});

export type Commission = (typeof commissions)[number];

export function commissionFor(key: CommissionKey) {
  const commission = commissions.find((each) => each.key === key);

  if (!commission) throw new Error(`There is no ${key} commission.`);

  return commission;
}

export function ticketOf(commission: Commission) {
  const { theme } = commission;
  const number = commissions.indexOf(commission) + 1;

  return {
    number: `No. ${String(number).padStart(2, "0")}`,
    client: commission.client,
    piece: commission.piece,
    type: commission.type,
    corners: `${String(theme.border?.radius ?? house.corners)}px`,
    paint: [
      theme.background?.page ?? house.page,
      theme.background?.panel ?? house.panel,
      theme.text?.colour ?? house.ink,
      theme.colours?.primary ?? house.primary,
    ],
  };
}
