import type { LoadedFaces } from "../model/commissions";
import {
  Fraunces,
  JetBrains_Mono,
  Nunito,
  Saira_Stencil,
} from "next/font/google";

const stencil = Saira_Stencil({
  subsets: ["latin"],
  variable: "--workshop-stencil",
  display: "swap",
  adjustFontFallback: false,
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--commission-mono",
  display: "swap",
  preload: false,
});

const serif = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--commission-serif",
  display: "swap",
  preload: false,
});

const round = Nunito({
  subsets: ["latin"],
  variable: "--commission-round",
  display: "swap",
  preload: false,
});

export const workshopFonts = `${stencil.variable} ${mono.variable} ${serif.variable} ${round.variable}`;

export const loadedFaces: LoadedFaces = {
  mono: mono.style.fontFamily,
  serif: serif.style.fontFamily,
  round: round.style.fontFamily,
};
