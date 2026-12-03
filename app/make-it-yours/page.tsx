import type { Metadata } from "next";
import { Playground } from "./playground";

export const metadata: Metadata = {
  title: "Make it yours · bottega-ui",
  description:
    "Change the colours, type, corners and motion of bottega-ui, watch every component restyle, and copy the CSS.",
};

export default function MakeItYours() {
  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <Playground />
    </main>
  );
}
