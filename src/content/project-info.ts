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
    { label: "Integrations", value: "Groq, HubSpot" },
  ],
  overviewTitle: "Overview",
  overview: [
    "The goal was to show an AI agent doing a real job on a real website: answer visitors' questions, stay within what the site says, and pass interested people to a CRM.",
    "The agency, its services and its use cases are made up. The software is not. Every chat reply comes from a live language model, and every form submission goes to HubSpot.",
    "It started from a BaseHub marketing template. The CMS, the template's pages and an earlier vector-search chat were replaced with the site you see now. The color theme and the hero layout are adapted from 21st.dev.",
  ],
  featuresTitle: "What it does",
  features: [
    {
      title: "Chat agent",
      text: "Streams answers based on the site's own content and links to the relevant page. The conversation follows the visitor from page to page.",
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
  flowDescription: "Each question goes through the same four steps.",
  flow: [
    {
      title: "Check",
      text: "The route checks the request's origin, applies a rate limit and validates the message with Zod.",
    },
    {
      title: "Add context",
      text: "The site's content and the agent's rules are added as instructions, along with the page the visitor is on.",
    },
    {
      title: "Generate",
      text: "The Vercel AI SDK streams the reply. If the main model is busy or fails to start, a second one takes over.",
    },
    {
      title: "Respond or hand off",
      text: "The visitor gets a text answer, or the contact form when they ask to talk to someone.",
    },
  ],
  decisionsTitle: "Key decisions",
  decisions: [
    {
      title: "Full context instead of vector search",
      text: "The site's content is small enough to fit in the prompt. That removed the embeddings and the vector database, and the agent always sees the whole site.",
    },
    {
      title: "One source for pages and agent",
      text: "The pages and the agent read the same typed content files. Changing a service updates both, so they can't drift apart.",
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
    { area: "AI", tools: ["Vercel AI SDK", "Groq", "GPT-OSS 120B", "Tool calling"] },
    { area: "Backend", tools: ["Next.js route handlers", "Zod", "HubSpot Forms API"] },
  ],
  limitsTitle: "Known limits",
  limits: [
    "Rate limits are kept in memory, so they reset when a server instance restarts. A strict limit would need a shared store such as Redis.",
    "Sending all content with every question works at this size. A much larger site would need search again.",
    "Like any language model, the agent can still make mistakes. Its rules reduce that but can't rule it out.",
  ],
  tryTitle: "Try it yourself",
  tryText:
    "Ask the agent something the site covers, then something it doesn't, and see how it handles each.",
};
