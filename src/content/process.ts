import type { ProcessStep } from "./types";

export const processSteps: ProcessStep[] = [
  {
    name: "Discover",
    summary: "We look at how the work is done today and choose one job worth handing to an agent.",
    outcome: "A short brief with one clear goal",
  },
  {
    name: "Design",
    summary:
      "We agree what the agent may say and do, what it must not do, and when a person steps in.",
    outcome: "Conversation design and rules",
  },
  {
    name: "Build",
    summary: "We connect your content and tools, and share a working version early.",
    outcome: "A working agent in a test space",
  },
  {
    name: "Test",
    summary: "Your team tries real questions, awkward ones included, and we fix what goes wrong.",
    outcome: "A tested agent your team has approved",
  },
  {
    name: "Launch",
    summary: "We start with a small share of conversations, watch closely, then open it up.",
    outcome: "The agent live, with a way to pause it",
  },
  {
    name: "Improve",
    summary: "We review conversations with you and update answers, rules and connections.",
    outcome: "Regular reviews and a list of next changes",
  },
];
