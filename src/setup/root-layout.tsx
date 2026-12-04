import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/widgets/site-footer";
import { SiteNavigation } from "@/widgets/site-navigation";
import { SmoothScroll } from "./smooth-scroll";
import "./site.css";

export const rootMetadata: Metadata = {
  title: "bottega-ui · We draw the line",
  description:
    "We draw the line between default and designed: accessible React components for Tailwind CSS v4, with motion built in.",
};

export function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-dvh bg-stone-ground font-house text-sign-ink">
        <SmoothScroll>
          <SiteNavigation />
          {children}
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
