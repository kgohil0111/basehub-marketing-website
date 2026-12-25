import type { Faq } from "./types";

export const faqs: Faq[] = [
  {
    question: "What is an AI agent?",
    answer:
      "It's software that understands a request in plain language and then does something useful with it, such as answering, asking a follow-up question or updating your CRM. It works within rules that you agree.",
  },
  {
    question: "What happens when the agent doesn't know the answer?",
    answer:
      "It says so and offers to pass the question to a person. We test this before launch, because a wrong answer costs more than no answer.",
  },
  {
    question: "How long does it take to launch?",
    answer:
      "Most single agents take between 2 and 6 weeks, depending on the job and the tools we connect. The services page has a typical timeline for each one.",
  },
  {
    question: "Do we need to change the tools we use?",
    answer:
      "Usually not. We connect to common CRMs, help desks, calendars and document tools. If a system has an API, we can normally work with it.",
  },
  {
    question: "Will it replace our team?",
    answer:
      "It's meant to take over the repetitive part. Your team keeps the conversations that need judgement, and sees everything the agent has said.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on the number of agents, the integrations and the support you want, so we don't publish prices. Send us a short message and we'll talk it through.",
  },
];
