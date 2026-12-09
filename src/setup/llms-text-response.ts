import { siteAddress } from "@/shared/site-map";
import { llmsText } from "@/shared/llms-text";

export function llmsTextResponse() {
  return new Response(llmsText(siteAddress), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
