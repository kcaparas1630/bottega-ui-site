export const stations = [
  {
    key: "materials",
    name: "Materials",
    claim: "Themed by tokens.",
    body: "Colour, type, corners and motion. Set them once and every component follows.",
  },
  {
    key: "inspection",
    name: "Inspection",
    claim: "Tested in a real browser.",
    body: "Every change runs the keyboard and accessibility tests in a browser and compares each state by screenshot.",
  },
  {
    key: "repairs",
    name: "Repairs",
    claim: "Installed, then updated.",
    body: "It is a dependency, so one update brings a fix to every app that uses it.",
  },
  {
    key: "apprentices",
    name: "Apprentices",
    claim: "Readable by agents.",
    body: "Every page is also plain Markdown, indexed in one llms.txt. Your agent reads the index, then the page for the part it uses.",
  },
] as const;

export type StationKey = (typeof stations)[number]["key"];

export function stationAt(key: StationKey) {
  const index = stations.findIndex((station) => station.key === key);

  return { ...stations[index], number: index + 1 };
}
