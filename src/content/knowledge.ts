import "server-only";

import { aboutPage } from "./about";
import { contactPage } from "./contact";
import { faqs } from "./faqs";
import { home } from "./home";
import { packages, pricingNote } from "./packages";
import { privacyPage } from "./privacy";
import { processSteps } from "./process";
import { projectInfoPage } from "./project-info";
import { services } from "./services";
import { site } from "./site";
import { exampleLabel, useCases } from "./use-cases";

const list = (items: string[]) => items.join("; ");

/** The whole site as plain text. This is the only thing the chat agent knows. */
export const knowledge = [
  `# ${site.name} (page: /)`,
  site.description,
  site.conceptNote,
  ...home.problem.items.map((item) => `Problem we solve: ${item.title}. ${item.text}`),

  "# Services (page: /services)",
  ...services.map((s) =>
    [
      `## ${s.name} (page: /services#${s.id})`,
      `${s.summary} Problem: ${s.problem}`,
      `Does: ${list(s.does)}.`,
      `Typical integrations: ${list(s.integrations)}.`,
      `Typical timeline: ${s.timeline}.`,
    ].join("\n"),
  ),

  "# How it works (page: /#how-it-works)",
  ...processSteps.map((s, i) => `${i + 1}. ${s.name}: ${s.summary} Result: ${s.outcome}.`),

  `# Use cases (page: /use-cases). Every one is an "${exampleLabel}", not a client.`,
  ...useCases.map((u) =>
    [
      `## ${u.name} (page: /use-cases#${u.id})`,
      `${u.business}. ${u.situation}`,
      `The agent: ${list(u.agent)}. ${u.handoff}`,
      `Services used: ${list(
        services.filter((s) => u.serviceIds.includes(s.id)).map((s) => s.name),
      )}.`,
    ].join("\n"),
  ),

  "# Packages (page: /packages)",
  pricingNote,
  ...packages.map(
    (p) =>
      `## ${p.name} for ${p.audience.toLowerCase()}\n${p.summary} Includes: ${list(p.includes)}. Good fit: ${p.goodFit}`,
  ),

  "# FAQ (page: /#faq)",
  ...faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`),

  "# About (page: /about)",
  ...aboutPage.body,
  ...aboutPage.principles.map((p) => `${p.title}: ${p.text}`),
  ...aboutPage.concept.text,

  "# How this website was built (page: /project-info)",
  ...projectInfoPage.overview,
  ...projectInfoPage.decisions.map((d) => `${d.title}: ${d.text}`),
  ...projectInfoPage.stack.map((group) => `${group.area}: ${list(group.tools)}.`),

  "# Contact (page: /contact)",
  `${contactPage.description} Useful to include: ${list(contactPage.next)}. The contact form is the only way to get in touch. No phone number, email address or office address is published.`,

  "# Privacy policy (page: /privacy-policy)",
  ...privacyPage.sections.map((s) => `${s.title}: ${s.text.join(" ")}`),
].join("\n\n");
