import "server-only";

import { aboutPage } from "./about";
import { contactPage } from "./contact";
import { faqs } from "./faqs";
import { home } from "./home";
import { packages, packagesPage, pricingNote } from "./packages";
import { privacyPage } from "./privacy";
import { processSteps } from "./process";
import { projectInfoPage } from "./project-info";
import { services, servicesPage } from "./services";
import { site } from "./site";
import type { KnowledgeChunk } from "./types";
import { exampleLabel, useCases } from "./use-cases";

const list = (items: string[]) => items.join("; ");
const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * The site split into chunks, one per topic. `yarn ingest` embeds and stores them,
 * and they are the only thing the chat agent can retrieve.
 * Overview chunks exist because "which one is fastest?" can't be answered from a single item.
 */
export const knowledgeChunks: KnowledgeChunk[] = [
  {
    id: "overview",
    title: `What ${site.name} does`,
    url: "/",
    content: [
      site.description,
      site.conceptNote,
      ...home.problem.items.map((item) => `Problem we solve: ${item.title}. ${item.text}`),
    ].join("\n"),
  },

  {
    id: "services-overview",
    title: "All services compared",
    url: "/services",
    content: [
      servicesPage.description,
      ...services.map((s) => `${s.name}: ${s.summary} Typical timeline: ${s.timeline}.`),
    ].join("\n"),
  },
  ...services.map((s) => ({
    id: `service-${s.id}`,
    title: s.name,
    url: `/services#${s.id}`,
    content: [
      `${s.summary} Problem: ${s.problem}`,
      `Does: ${list(s.does)}.`,
      `Typical integrations: ${list(s.integrations)}.`,
      `Typical timeline: ${s.timeline}.`,
    ].join("\n"),
  })),

  {
    id: "process",
    title: "How a project works, step by step",
    url: "/#how-it-works",
    content: processSteps
      .map((s, i) => `${i + 1}. ${s.name}: ${s.summary} Result: ${s.outcome}.`)
      .join("\n"),
  },

  {
    id: "use-cases-overview",
    title: "All use cases",
    url: "/use-cases",
    content: [
      `Every use case is an "${exampleLabel}", not a client.`,
      ...useCases.map((u) => `${u.name}: ${u.business}.`),
    ].join("\n"),
  },
  ...useCases.map((u) => ({
    id: `use-case-${u.id}`,
    title: `Use case: ${u.name}`,
    url: `/use-cases#${u.id}`,
    content: [
      `${exampleLabel}, not a client. ${u.business}. ${u.situation}`,
      `The agent: ${list(u.agent)}. ${u.handoff}`,
      `Services used: ${list(
        services.filter((s) => u.serviceIds.includes(s.id)).map((s) => s.name),
      )}.`,
    ].join("\n"),
  })),

  {
    id: "packages-overview",
    title: "Packages and pricing",
    url: "/packages",
    content: [
      packagesPage.description,
      pricingNote,
      ...packages.map((p) => `${p.name}, for ${p.audience.toLowerCase()}: ${p.summary}`),
    ].join("\n"),
  },
  ...packages.map((p) => ({
    id: `package-${p.id}`,
    title: `${p.name} package`,
    url: "/packages",
    content: `For ${p.audience.toLowerCase()}. ${p.summary} Includes: ${list(p.includes)}. Good fit: ${p.goodFit}`,
  })),

  ...faqs.map((f) => ({
    id: `faq-${slug(f.question)}`,
    title: f.question,
    url: "/#faq",
    content: f.answer,
  })),

  {
    id: "about",
    title: `About ${site.name}`,
    url: "/about",
    content: [
      ...aboutPage.body,
      ...aboutPage.principles.map((p) => `${p.title}: ${p.text}`),
    ].join("\n"),
  },
  {
    id: "about-concept",
    title: `Is ${site.name} a real company?`,
    url: "/about",
    content: aboutPage.concept.text.join("\n"),
  },

  {
    id: "project-overview",
    title: "How this website was built",
    url: "/project-info",
    content: [
      ...projectInfoPage.overview,
      ...projectInfoPage.stack.map((group) => `${group.area}: ${list(group.tools)}.`),
    ].join("\n"),
  },
  {
    id: "project-chat-flow",
    title: "How the chat agent on this website works",
    url: "/project-info",
    content: projectInfoPage.flow.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join("\n"),
  },
  {
    id: "project-decisions",
    title: "Technical decisions behind this website",
    url: "/project-info",
    content: projectInfoPage.decisions.map((d) => `${d.title}: ${d.text}`).join("\n"),
  },

  {
    id: "contact",
    title: "How to contact us",
    url: "/contact",
    content: `${contactPage.description} Useful to include: ${list(contactPage.next)}. The contact form is the only way to get in touch. No phone number, email address or office address is published.`,
  },

  ...privacyPage.sections.map((s) => ({
    id: `privacy-${slug(s.title)}`,
    title: `Privacy: ${s.title}`,
    url: "/privacy-policy",
    content: s.text.join("\n"),
  })),
];
