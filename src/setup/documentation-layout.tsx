import type { ReactNode } from "react";
import { DocumentationSidebar } from "@/widgets/documentation-page";

export function DocumentationLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid gap-10 px-6 pt-10 pb-32 md:px-14 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16 lg:pt-20">
      <DocumentationSidebar />
      <main id="content" tabIndex={-1} className="min-w-0 outline-none">
        {children}
      </main>
    </div>
  );
}
