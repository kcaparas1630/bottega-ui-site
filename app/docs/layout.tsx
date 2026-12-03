import type { ReactNode } from "react";
import { DocsNavigation } from "./docs-navigation";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid gap-10 px-6 pt-10 pb-32 md:px-14 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16 lg:pt-20 lg:has-[nav[data-collapsed=true]]:grid-cols-[3rem_minmax(0,1fr)]">
      <DocsNavigation />
      <main id="content" tabIndex={-1} className="min-w-0 outline-none">
        {children}
      </main>
    </div>
  );
}
