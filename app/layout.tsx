import type { Metadata } from "next";
import "./globals.css";
import { MobileMenu } from "./mobile-menu";
import { destinations } from "./nav-links";
import { SiteFooter } from "@/widgets/site-footer";
import { SiteNavigation } from "./site-navigation";
import { SmoothScroll } from "./smooth-scroll";

export const metadata: Metadata = {
  title: "bottega-ui · We draw the line",
  description:
    "We draw the line between default and designed: accessible React components for Tailwind CSS v4, with motion built in.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-dvh bg-stone-ground font-house text-sign-ink">
        <SmoothScroll>
          <SiteNavigation />
          {children}
          <SiteFooter />
        </SmoothScroll>
        <MobileMenu destinations={destinations} />
      </body>
    </html>
  );
}
