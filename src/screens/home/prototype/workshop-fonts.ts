// PROTOTYPE round 4, throw away. The workshop's two labelling faces: a
// stencil for what is painted on crates and stamps, a typewriter for what
// is typed on tickets.
import { Courier_Prime, Saira_Stencil } from "next/font/google";

const stencil = Saira_Stencil({
  subsets: ["latin"],
  variable: "--ws-stencil",
  display: "swap",
});
const typed = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--ws-typed",
  display: "swap",
});

export const workshopFonts = `${stencil.variable} ${typed.variable}`;
