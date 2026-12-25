import type { PageIntro } from "./types";

export const aboutPage: PageIntro & {
  body: string[];
  principlesTitle: string;
  principles: { title: string; text: string }[];
  concept: { title: string; text: string[] };
} = {
  title: "Useful agents, with clear limits",
  description:
    "Northdesk AI builds AI agents for businesses that don't have an AI team and don't want to need one.",
  body: [
    "Small and mid-size businesses run on conversations: questions, bookings, enquiries and requests. Many of them repeat, and they all compete for the same few people.",
    "We take one of those conversations, understand how it's handled today, and build an agent that handles the routine part well. Then we decide together what comes next.",
  ],
  principlesTitle: "How we work",
  principles: [
    {
      title: "One job first",
      text: "An agent with one clear job is easier to test, trust and improve than one that tries to do everything.",
    },
    {
      title: "No guessing",
      text: "Agents answer from approved content. When the answer isn't there, they say so and bring in a person.",
    },
    {
      title: "People stay in charge",
      text: "Your team sets the rules, sees every conversation and can pause the agent at any time.",
    },
    {
      title: "Only the data it needs",
      text: "We connect the information the job requires and leave the rest where it is.",
    },
  ],
  concept: {
    title: "About this project",
    text: [
      "Northdesk AI is a concept project. The agency is fictional and so are the example scenarios. There are no clients, results or testimonials on this site because there are none to show.",
      "What's real is the build. The chat agent answers from this site's own content, and the contact form sends to a live CRM.",
    ],
  },
};
