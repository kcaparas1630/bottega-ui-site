import { commissions, ticketOf } from "../commissions";

const loaded = {
  mono: "'JetBrains Mono', 'JetBrains Mono Fallback'",
  serif: "'Fraunces', 'Fraunces Fallback'",
  round: "'Nunito', 'Nunito Fallback'",
};

test("there are four commissions, the house first", () => {
  expect(commissions.map((commission) => commission.client)).toEqual([
    "The house",
    "Low Tide FM",
    "Maison Verte",
    "Bloom",
  ]);
});

test("the house commission changes no token", () => {
  expect(commissions[0].variables).toEqual({});
});

test("every other commission is a theme the package accepts", () => {
  for (const commission of commissions.slice(1)) {
    expect(Object.keys(commission.variables).length).toBeGreaterThan(0);
  }
});

test("the ticket reads its paint and corners from the theme", () => {
  expect(ticketOf(commissions[1], loaded)).toEqual({
    number: "No. 02",
    client: "Low Tide FM",
    piece: "A radio app",
    type: "JetBrains Mono",
    corners: "0px",
    paint: ["#0d0b14", "#17132a", "#f4f1ff", "#c8ff3d"],
  });
});

test("where a theme leaves a value out, the ticket shows the house value", () => {
  const ticket = ticketOf(commissions[0], loaded);

  expect(ticket.paint).toEqual(["#ecece6", "#ffffff", "#171715", "#f2b90c"]);
  expect(ticket.corners).toBe("4px");
  expect(ticket.type).toBe("Schibsted Grotesk");
});

test("the ticket names the typeface the browser loads for the theme", () => {
  expect(ticketOf(commissions[2], loaded).type).toBe("Fraunces");
  expect(
    ticketOf(commissions[3], { ...loaded, round: '"Quicksand"' }).type,
  ).toBe("Quicksand");
});

test("each commission names its own face, the house included", () => {
  expect(commissions[0].face).toContain("Schibsted Grotesk");
  expect(commissions[2].face).toContain("--commission-serif");
});
