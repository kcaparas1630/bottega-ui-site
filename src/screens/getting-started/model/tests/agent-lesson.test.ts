import { agentLesson } from "../agent-lesson";
import { gettingStartedMarkdown } from "../getting-started-markdown";

const origin = "https://example.com";
const lesson = agentLesson(origin, "0.4.0");

test("opens with the whole of Getting started, as its plain-text twin has it", () => {
  expect(lesson.startsWith(gettingStartedMarkdown(origin, "0.4.0"))).toBe(true);
});

test("ends by pointing the agent at llms.txt for every other page", () => {
  expect(lesson).toContain("## Where the rest is");
  expect(lesson.trimEnd().endsWith("https://example.com/llms.txt")).toBe(true);
});
