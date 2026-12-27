export const chatCopy = {
  name: "Northdesk agent",
  subtitle: "Answers from this website",
  greeting:
    "Hi, I'm the Northdesk agent. Ask me about our services, timelines, packages or how a project works.",
  placeholder: "Ask about services, timelines or packages",
  disclaimer: "AI can make mistakes. Please don't share sensitive details.",
  launcher: "Ask the agent",
  leadIntro: "Leave your details here and a person will read them.",
  errorBusy: "The agent is busy right now. Please try again in a minute, or use the contact form.",
  errorFallback: "The agent can't reply right now. Please try again, or use the contact form.",
};

export const askPage = {
  title: "Ask the Northdesk agent",
  description: "A live AI agent that answers questions using the content of this website.",
};

const defaultQuestions = [
  "What does Northdesk AI do?",
  "How long does a project take?",
  "Which agent should I start with?",
];

const questionsByPath: Record<string, string[]> = {
  "/": [
    "Which agent would suit a small business?",
    "How long does it take to launch?",
    "What happens if the agent doesn't know?",
  ],
  "/services": [
    "What does the lead qualification agent do?",
    "Which tools can you connect to?",
    "Which agent is fastest to launch?",
  ],
  "/use-cases": [
    "How could an agent help a clinic?",
    "Are these real clients?",
    "What would an online store use?",
  ],
  "/packages": [
    "What's the difference between Starter and Growth?",
    "How much does it cost?",
    "Which package fits several teams?",
  ],
  "/about": [
    "Is Northdesk AI a real company?",
    "How do you stop agents from guessing?",
    "What are the steps of a project?",
  ],
  "/contact": [
    "What should I include in my message?",
    "Can I leave my details here?",
    "How long does a project take?",
  ],
  "/project-info": [
    "How was this site built?",
    "How does the chat agent work?",
    "Is Northdesk AI a real company?",
  ],
  "/privacy-policy": [
    "What happens to my chat messages?",
    "Where are my contact details stored?",
    "How can I have my data deleted?",
  ],
};

export function suggestedQuestions(path: string): string[] {
  return questionsByPath[path] ?? defaultQuestions;
}
