import { stationAt, stations } from "../stations";

test("each station is numbered by its place on the route", () => {
  expect(stations.map((station) => stationAt(station.key).number)).toEqual([
    1, 2, 3, 4,
  ]);
});
