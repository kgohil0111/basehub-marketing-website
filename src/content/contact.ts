import type { PageIntro } from "./types";

export const contactPage: PageIntro & { nextTitle: string; next: string[]; agentPrompt: string } = {
  title: "Tell us what keeps repeating",
  description: "A few lines are enough. Which questions or tasks take up your team's time?",
  nextTitle: "What helps us most",
  next: [
    "The job you'd like to hand over first",
    "The tools you use today, such as your CRM or help desk",
    "Roughly how often the job comes up",
  ],
  agentPrompt: "Not ready to write? Ask the agent first.",
};

/**
 * The values must match the internal values of the `company_size` dropdown in
 * HubSpot exactly, or HubSpot rejects the submission.
 */
export const companySizes = [
  { value: "1-10", label: "1 to 10 people" },
  { value: "11-50", label: "11 to 50 people" },
  { value: "51-200", label: "51 to 200 people" },
  { value: "201-500", label: "201 to 500 people" },
  { value: "500+", label: "More than 500 people" },
];

export const leadForm = {
  consent:
    "I agree that my details are stored and used to reply to my message, as described in the",
  consentLink: "privacy policy",
  submit: "Send message",
  submitting: "Sending",
  successTitle: "Your message has been sent",
  success:
    "Thank you for trying it. Northdesk AI is a concept project, so your message goes to the person who built this site.",
  error: "Your message was not sent. Please try again in a moment.",
};
