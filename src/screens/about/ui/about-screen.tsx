import type { Metadata } from "next";
import { descriptionOf } from "@/shared/site-map";
import { AboutMotion } from "./about-motion";
import { Closing } from "./closing";
import { DefaultHero } from "./default-hero";
import { DefaultStory } from "./default-story";
import { DesignedRules } from "./designed-rules";
import { defaultFace } from "./panel";
import { TheLine } from "./the-line";
import "./default-look.css";

export const aboutMetadata: Metadata = {
  title: "Why we drew the line · bottega-ui",
  description: descriptionOf("/about"),
};

export function AboutScreen() {
  return (
    <main id="content" tabIndex={-1} className="outline-none">
      <AboutMotion />

      <div className={`${defaultFace} text-[#18181b]`}>
        <DefaultHero />
        <DefaultStory />
      </div>

      <TheLine />
      <DesignedRules />
      <Closing />
    </main>
  );
}
