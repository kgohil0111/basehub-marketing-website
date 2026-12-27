import type { PageIntro, Service } from "./types";

export const servicesPage: PageIntro = {
  title: "Five agents, each with one clear job",
  description:
    "Start with the one that removes the most repetitive work. Each agent can run alone or pass work to the others.",
};

export const services: Service[] = [
  {
    id: "website-chat-agent",
    name: "Website chat agent",
    summary: "Answers visitor questions from your own content, at any hour.",
    problem:
      "Visitors have a question your website already answers, but they can't find it. Outside office hours nobody replies, so they leave.",
    does: [
      "Answers from content you approve, and links to the right page",
      "Says so when it doesn't know, instead of guessing",
      "Collects contact details when a visitor wants to talk to a person",
    ],
    integrations: ["Your website or CMS", "HubSpot", "Slack or email alerts"],
    timeline: "2 to 3 weeks",
  },
  {
    id: "lead-qualification-agent",
    name: "Lead qualification agent",
    summary: "Asks the first questions, so your team starts with the right leads.",
    problem:
      "Every enquiry looks the same in the inbox. Your team spends its time on calls that were never a fit while good leads wait.",
    does: [
      "Asks the questions your sales team would ask first",
      "Sorts enquiries using rules you set",
      "Adds the lead and a short summary to your CRM, then alerts the right person",
    ],
    integrations: ["HubSpot", "Pipedrive", "Salesforce", "Google Calendar"],
    timeline: "3 to 4 weeks",
  },
  {
    id: "customer-support-agent",
    name: "Customer support agent",
    summary: "Handles the common questions and hands over the difficult ones.",
    problem:
      "The same few questions fill the support queue every day, and customers with a real problem wait behind them.",
    does: [
      "Replies to common questions using your help articles and policies",
      "Looks up details such as order status in connected systems",
      "Passes complex or sensitive cases to a person, with the full conversation",
    ],
    integrations: ["Zendesk", "Intercom", "Shopify", "Shared email inboxes"],
    timeline: "4 to 6 weeks",
  },
  {
    id: "internal-knowledge-agent",
    name: "Internal knowledge agent",
    summary: "Gives your team one place to ask how things are done.",
    problem:
      "The answer exists somewhere in a drive, a wiki or an old message. People ask a colleague instead, and both lose time.",
    does: [
      "Answers staff questions from your documents and shows the source",
      "Respects who is allowed to see which document",
      "Lists the questions it couldn't answer, so you know what to write down",
    ],
    integrations: ["Google Drive", "Notion", "SharePoint", "Slack", "Microsoft Teams"],
    timeline: "3 to 5 weeks",
  },
  {
    id: "workflow-automation",
    name: "Workflow automation",
    summary: "Moves information between your tools without copy and paste.",
    problem:
      "Someone copies details from email into a spreadsheet, then into another system. It's slow, and small mistakes slip through.",
    does: [
      "Reads incoming emails, forms and files, and pulls out the details that matter",
      "Updates your systems and prepares the next step, such as a reply or a task",
      "Asks a person to approve anything important before it happens",
    ],
    integrations: ["Gmail and Outlook", "Google Sheets", "Airtable", "Xero", "Your own API"],
    timeline: "3 to 6 weeks",
  },
];
