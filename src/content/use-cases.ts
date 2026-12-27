import type { PageIntro, UseCase } from "./types";

export const useCasesPage: PageIntro = {
  title: "What an agent's day could look like",
  description:
    "These are example scenarios, not client work. They show how an agent could fit into four kinds of business.",
};

export const exampleLabel = "Example scenario";

export const useCases: UseCase[] = [
  {
    id: "clinic-bookings",
    name: "Clinic bookings",
    business: "A physiotherapy clinic with a small front desk",
    situation:
      "Calls arrive while staff are with patients. Many are simple requests to book, move or cancel an appointment.",
    agent: [
      "Offers free times from the clinic calendar",
      "Books, moves or cancels the appointment and sends a confirmation",
      "Gives no medical advice, and passes those questions to staff",
    ],
    handoff: "Anything about symptoms or treatment goes to the clinic team.",
    serviceIds: ["website-chat-agent", "workflow-automation"],
    transcript: [
      { from: "visitor", text: "Can I move my Thursday appointment to next week?" },
      {
        from: "agent",
        text: "Yes. Tuesday at 10:30 or Wednesday at 16:00 are free. Which suits you?",
      },
      { from: "visitor", text: "Tuesday please. Should I keep icing my knee?" },
      {
        from: "agent",
        text: "You're booked for Tuesday at 10:30. I'll ask the clinic team to reply about your knee.",
      },
    ],
  },
  {
    id: "real-estate-enquiries",
    name: "Real estate enquiries",
    business: "A local estate agency with a busy listings page",
    situation:
      "Enquiries come in during evenings and weekends. By Monday, some buyers have already booked a viewing elsewhere.",
    agent: [
      "Answers questions about a property from its listing",
      "Asks about budget, area and moving date",
      "Suggests viewing times and sends the estate agent a summary",
    ],
    handoff: "Offers, negotiation and legal questions go to an estate agent.",
    serviceIds: ["website-chat-agent", "lead-qualification-agent"],
    transcript: [
      { from: "visitor", text: "Does the flat on Mill Lane have parking?" },
      {
        from: "agent",
        text: "Yes, one allocated space. Are you hoping to move by a certain date?",
      },
      { from: "visitor", text: "By the end of March." },
      {
        from: "agent",
        text: "Thanks. I can suggest Saturday at 11:00 for a viewing. Shall I ask the estate agent to confirm?",
      },
    ],
  },
  {
    id: "ecommerce-support",
    name: "E-commerce support",
    business: "An online store with a small support team",
    situation:
      "Most messages ask where an order is or how returns work. Damaged and missing orders wait in the same queue.",
    agent: [
      "Looks up the order and shares its delivery status",
      "Explains the returns policy and starts a return",
      "Moves damaged or missing orders to the front of the queue",
    ],
    handoff: "Refund decisions and complaints go to the support team.",
    serviceIds: ["customer-support-agent"],
    transcript: [
      { from: "visitor", text: "My order arrived with a broken mug." },
      { from: "agent", text: "I'm sorry about that. Could you add a photo of the damage?" },
      { from: "visitor", text: "Sent." },
      {
        from: "agent",
        text: "Thank you. I've passed this to the support team as a priority, with your photo and order details.",
      },
    ],
  },
  {
    id: "b2b-lead-intake",
    name: "B2B lead intake",
    business: "A software consultancy that gets enquiries by form and email",
    situation:
      "Senior staff read every enquiry to work out who should take it. Replies are slow in busy weeks.",
    agent: [
      "Reads each enquiry and asks for any missing details",
      "Checks it against the rules for a good fit",
      "Creates the CRM record and offers a meeting time",
    ],
    handoff: "Pricing and scope are always discussed with a person.",
    serviceIds: ["lead-qualification-agent", "workflow-automation"],
    transcript: [
      { from: "visitor", text: "We need help replacing an old booking system." },
      {
        from: "agent",
        text: "Happy to help. How many people use it, and is there a date you need it by?",
      },
      { from: "visitor", text: "About 40 staff, ideally before summer." },
      {
        from: "agent",
        text: "Thanks, that's enough for a first call. Would Thursday at 14:00 work?",
      },
    ],
  },
];
