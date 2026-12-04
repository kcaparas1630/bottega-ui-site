import { siteAddress } from "@/shared/site-map";
import { llmsText } from "./llms-text";

export function llmsTextResponse() {
  return new Response(llmsText(siteAddress), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
