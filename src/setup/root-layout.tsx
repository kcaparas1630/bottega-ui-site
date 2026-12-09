import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata, siteAddress } from "@/shared/site-map";
import { SiteFooter } from "@/widgets/site-footer";
import { SiteNavigation } from "@/widgets/site-navigation";
import { siteDescription, siteTitle } from "./site-description";
import { SmoothScroll } from "./smooth-scroll";
import "./site.css";

export const rootMetadata: Metadata = {
  metadataBase: siteAddress,
  ...pageMetadata({
    title: siteTitle,
    description: siteDescription,
    path: "/",
    hasSocialCard: true,
  }),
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
        <Analytics />
      </body>
    </html>
  );
}
