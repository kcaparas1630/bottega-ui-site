import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/widgets/site-footer";
import { SiteNavigation } from "@/widgets/site-navigation";
import { siteDescription, siteTitle } from "./site-description";
import { SmoothScroll } from "./smooth-scroll";
import "./site.css";

export const rootMetadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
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
