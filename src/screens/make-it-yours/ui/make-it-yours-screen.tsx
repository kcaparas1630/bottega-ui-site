import type { Metadata } from "next";
import { TokenEditor } from "./token-editor";

export const makeItYoursMetadata: Metadata = {
  title: "Make it yours · bottega-ui",
  description:
    "Change the colours, type, corners and motion of bottega-ui, watch every component restyle, and copy the CSS.",
};

export function MakeItYoursScreen() {
  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <TokenEditor />
    </main>
  );
}
