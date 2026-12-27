import type { NavLink } from "./types";

export const site = {
  name: "Northdesk AI",
  tagline: "AI agents for small and mid-size businesses",
  description:
    "Northdesk AI designs and builds AI agents that answer questions, qualify leads and follow up for small and mid-size businesses.",
  conceptLabel: "Concept project",
  conceptNote:
    "Northdesk AI is a fictional agency, made as a portfolio piece. The chat agent and the contact form are real and working.",
  primaryCta: { label: "Talk to us", href: "/contact" } satisfies NavLink,
};

export const mainNav: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "Use cases", href: "/use-cases" },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
];

export const footerNav: NavLink[] = [
  ...mainNav,
  { label: "Ask the agent", href: "/ask-ai" },
  { label: "Contact", href: "/contact" },
  { label: "Project info", href: "/project-info" },
  { label: "Privacy policy", href: "/privacy-policy" },
];
