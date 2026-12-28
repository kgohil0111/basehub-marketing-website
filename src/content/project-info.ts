import type { PageIntro } from "./types";

type Item = { title: string; text: string };

export const projectInfoPage: PageIntro & {
  facts: { label: string; value: string }[];
  overviewTitle: string;
  overview: string[];
  featuresTitle: string;
  features: Item[];
  flowTitle: string;
  flowDescription: string;
  flow: Item[];
  decisionsTitle: string;
  decisions: Item[];
  stackTitle: string;
  stack: { area: string; tools: string[] }[];
  limitsTitle: string;
  limits: string[];
  tryTitle: string;
  tryText: string;
} = {
  title: "How this project was built",
  description:
    "Northdesk AI is a portfolio project: a marketing site for a fictional AI agency, with a working chat agent and a lead form connected to HubSpot.",
  facts: [
    { label: "Type", value: "Portfolio concept" },
    { label: "Scope", value: "Design, copy, frontend, backend" },
    { label: "Built with", value: "Next.js, React, TypeScript" },
    { label: "Integrations", value: "Groq, OpenAI, Neon, HubSpot" },
  ],
  overviewTitle: "Overview",
  overview: [
    "The goal was to build a retrieval-augmented generation (RAG) pipeline and put it to work on a real website: find the content that answers a visitor's question, reply using only that, and pass interested people to a CRM.",
    "The agency, its services and its use cases are made up. The software is not. Every chat reply comes from a live language model, and every form submission goes to HubSpot.",
    "It started from a BaseHub marketing template. The CMS and the template's pages were replaced with the site you see now. The color theme and the hero layout are adapted from 21st.dev.",
  ],
  featuresTitle: "What it does",
  features: [
    {
      title: "Chat agent",
      text: "Searches the site's content by meaning, streams an answer based on what it finds and shows the source pages. The conversation follows the visitor from page to page.",
    },
    {
      title: "Lead capture in the chat",
      text: "When someone wants to get in touch, the model calls a tool that opens the contact form inside the conversation.",
    },
    {
      title: "HubSpot integration",
      text: "The contact page and the chat share one form. Each lead is saved with its source, the page it came from and the visitor's consent.",
    },
    {
      title: "Responsive, themed interface",
      text: "Works on phones and desktops, in dark and light themes, with keyboard navigation, a skip link and labelled form errors.",
    },
  ],
  flowTitle: "How a chat message is handled",
  flowDescription: "The site's content is split into chunks, embedded and stored ahead of time. Each question then goes through the same four steps.",
  flow: [
    {
      title: "Check",
      text: "The route checks the request's origin, applies a rate limit and validates the message with Zod.",
    },
    {
      title: "Retrieve",
      text: "The question is turned into an embedding, and pgvector finds the six chunks of site content closest to it in meaning.",
    },
    {
      title: "Generate",
      text: "The model gets those chunks with the agent's rules, and the Vercel AI SDK streams the reply. If the main model is busy or fails to start, a second one takes over.",
    },
    {
      title: "Respond or hand off",
      text: "The visitor gets an answer with its sources, or the contact form when they ask to talk to someone.",
    },
  ],
  decisionsTitle: "Key decisions",
  decisions: [
    {
      title: "One chunk per topic",
      text: "Each service, use case, package and FAQ is its own chunk, instead of text cut every few hundred characters. A match is always a complete thought, with a link to the place it came from.",
    },
    {
      title: "One source for pages and agent",
      text: "The pages and the search index are built from the same typed content files. After an edit, one command rebuilds the index.",
    },
    {
      title: "A form instead of free-text details",
      text: "The agent is told not to ask for contact details in the chat. The form collects them, with validation and consent, and the model never submits it.",
    },
    {
      title: "A provider that can be swapped",
      text: "Groq, OpenAI or OpenRouter can be chosen with environment variables, without changing code. API keys stay on the server.",
    },
  ],
  stackTitle: "Tech stack",
  stack: [
    { area: "Frontend", tools: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"] },
    { area: "AI", tools: ["RAG", "OpenAI embeddings", "Vercel AI SDK", "Groq", "GPT-OSS 120B", "Tool calling"] },
    { area: "Backend", tools: ["Neon Postgres", "pgvector", "Next.js route handlers", "Zod", "HubSpot Forms API"] },
  ],
  limitsTitle: "Known limits",
  limits: [
    "Rate limits are kept in memory, so they reset when a server instance restarts. A strict limit would need a shared store such as Redis.",
    "The site is small enough to fit in a single prompt, so search isn't strictly needed here. It is used to show the pattern, which keeps working as content grows.",
    "The index is rebuilt by hand after content changes. Until then the agent answers from the older text.",
    "Like any language model, the agent can still make mistakes. Its rules reduce that but can't rule it out.",
  ],
  tryTitle: "Try it yourself",
  tryText:
    "Ask the agent something the site covers, then something it doesn't, and see how it handles each.",
};
