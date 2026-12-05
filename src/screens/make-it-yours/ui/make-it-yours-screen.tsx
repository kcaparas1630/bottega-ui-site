import type { Metadata } from "next";
import { descriptionOf } from "@/shared/site-map";
import { TokenEditor } from "./token-editor";

export const makeItYoursMetadata: Metadata = {
  title: "Make it yours · bottega-ui",
  description: descriptionOf("/make-it-yours"),
};

export function MakeItYoursScreen() {
  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <TokenEditor />
    </main>
  );
}
