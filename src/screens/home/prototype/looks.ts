// PROTOTYPE round 3, throw away. Three looks, each a theme the package's
// own themeVariables accepts. Nothing here restyles a component by hand.
import { type Theme, themeVariables } from "bottega-ui/tokens";

const fontFamilies = {
  mono: `var(--proto-mono), ui-monospace, Menlo, monospace`,
  serif: `var(--proto-serif), Georgia, serif`,
  round: `var(--proto-round), ui-rounded, system-ui, sans-serif`,
};

const themes: { key: string; name: string; made: string; theme: Theme }[] = [
  {
    key: "house",
    name: "House",
    made: "The look it ships with. A ticket desk: Stepper, Radio, Switch, Button.",
    theme: {},
  },
  {
    key: "night",
    name: "Low Tide FM",
    made: "A radio app. Tabs, List, Switch, Button.",
    theme: {
      text: { colour: "#f4f1ff", mutedColour: "#a79fc4", fontFamily: "mono" },
      background: { page: "#0d0b14", panel: "#17132a" },
      border: { colour: "#c8ff3d", radius: 0 },
      colours: { primary: "#c8ff3d", error: "#ff6b6b" },
    },
  },
  {
    key: "maison",
    name: "Maison Verte",
    made: "A restaurant booking. Field, Select, Radio, Checkbox, Button.",
    theme: {
      text: { colour: "#2a1512", mutedColour: "#6b4f48", fontFamily: "serif" },
      background: { page: "#f3e9dc", panel: "#fffaf2" },
      border: { colour: "#2a1512", radius: 0 },
      colours: { primary: "#b3261e", error: "#8a1a12" },
    },
  },
  {
    key: "bloom",
    name: "Bloom",
    made: "A habit tracker. Stepper, Checkbox, Switch, Button.",
    theme: {
      text: { colour: "#2b2350", mutedColour: "#5f578f", fontFamily: "round" },
      background: { page: "#e6e0ff", panel: "#ffffff" },
      border: { colour: "#2b2350", radius: 8 },
      colours: { primary: "#6c4cff", error: "#c2255c" },
    },
  },
];

export const looks = themes.map(({ theme, ...look }) => {
  const result = themeVariables(theme, { fontFamilies });
  if (!result.accepted) throw new Error(`look ${look.key} was refused`);

  return {
    ...look,
    theme,
    variables: result.variables,
    tokens: Object.keys(result.variables).length,
  };
});
