import type { Package, PageIntro } from "./types";

export const packagesPage: PageIntro = {
  title: "Three ways to start",
  description:
    "Every business has different tools and rules, so we agree the scope with you before we talk about cost.",
};

export const packageCta = "Talk to us";

export const pricingNote =
  "We don't publish prices. Cost depends on the number of agents, the tools we connect and how much help you want after launch.";

export const packages: Package[] = [
  {
    id: "starter",
    name: "Starter",
    audience: "Small businesses",
    summary: "One agent doing one job well.",
    includes: [
      "One agent from our services",
      "Answers based on your existing content",
      "One connection, such as your CRM or calendar",
      "Testing with your team before launch",
    ],
    goodFit: "You know which repetitive job you want to hand over first.",
  },
  {
    id: "growth",
    name: "Growth",
    audience: "Mid-size businesses",
    summary: "Agents connected to the tools your teams already use.",
    includes: [
      "More than one agent, or one agent across several teams",
      "Several integrations, such as CRM, help desk and calendar",
      "Rules for handing over to the right person",
      "Regular reviews after launch",
    ],
    goodFit: "Several teams deal with the same enquiries in different tools.",
  },
  {
    id: "custom",
    name: "Custom",
    audience: "Businesses with special requirements",
    summary: "A scope built around your systems and rules.",
    includes: [
      "Connections to in-house or less common systems",
      "Extra controls for access, approval and record keeping",
      "A step-by-step rollout across teams or locations",
      "A support plan agreed with you",
    ],
    goodFit: "Your systems, security or approval rules don't fit a standard setup.",
  },
];
