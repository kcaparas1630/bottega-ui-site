import { readFile } from "node:fs/promises";
import path from "node:path";

export const cardSize = { width: 1200, height: 630 };

export const cardContentType = "image/png";

export const house = {
  signInk: "#171715",
  panelWhite: "#ffffff",
  onInkSecondary: "rgba(255, 255, 255, 0.7)",
  onInkOff: "rgba(255, 255, 255, 0.6)",
  lineYellow: "#f2b90c",
  font: "Schibsted Grotesk",
};

const fontFolder = path.join(
  process.cwd(),
  "node_modules/@fontsource/schibsted-grotesk/files",
);

const weights = [600, 800] as const;

export const houseFonts = await Promise.all(
  weights.map(async (weight) => ({
    name: house.font,
    weight,
    style: "normal" as const,
    data: await readFile(
      path.join(
        fontFolder,
        `schibsted-grotesk-latin-${String(weight)}-normal.woff`,
      ),
    ),
  })),
);
