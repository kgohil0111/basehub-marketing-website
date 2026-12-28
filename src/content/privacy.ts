import type { PageIntro } from "./types";

export const privacyPage: PageIntro & {
  updated: string;
  sections: { title: string; text: string[] }[];
} = {
  title: "Privacy policy",
  description: "What this site collects, why, and who processes it.",
  updated: "28 December 2026",
  sections: [
    {
      title: "Who runs this site",
      text: [
        "Northdesk AI is a concept project, not a registered company. The site is run by the person who built it as a portfolio piece.",
      ],
    },
    {
      title: "The contact form",
      text: [
        "When you send the form, on the contact page or inside the chat, we collect your name, email address, company, company size, phone number and message. Only your email address and your agreement are required.",
        "We also record the page you sent it from, whether you used the contact form or the chat, and the time you agreed to this policy. The details are stored in HubSpot and used to reply to you. They are not sold or used for a newsletter.",
      ],
    },
    {
      title: "The chat agent",
      text: [
        "Messages you type in the chat are sent to two AI providers: OpenAI, which turns your question into numbers so we can search this site's content, and Groq, which generates the reply. Please don't type sensitive information in the chat.",
        "The conversation is kept in your browser tab so that it follows you between pages. It is removed when you reset the chat or close the tab. We don't save conversations in a database of our own.",
      ],
    },
    {
      title: "Technical data and cookies",
      text: [
        "Your IP address is held in memory for a short time to limit how many requests one visitor can make. The hosting provider may also keep standard server logs.",
        "The site saves your light or dark theme choice in your browser. It doesn't use advertising or analytics cookies.",
      ],
    },
    {
      title: "Your choices",
      text: [
        "You can ask to see, correct or delete the details you sent. Use the contact form with the same email address and say what you'd like us to do.",
      ],
    },
  ],
};
