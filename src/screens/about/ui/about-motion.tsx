"use client";

import { loadSplitMotion, useMotion } from "@/shared/motion";
import { tellTheStory } from "../model/story-motion";

export function AboutMotion() {
  useMotion(loadSplitMotion, tellTheStory);

  return null;
}
