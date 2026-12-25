export type NavLink = { label: string; href: string };

export type Service = {
  id: string;
  name: string;
  summary: string;
  problem: string;
  does: string[];
  integrations: string[];
  timeline: string;
};

export type ProcessStep = { name: string; summary: string; outcome: string };

export type TranscriptLine = { from: "visitor" | "agent"; text: string };

export type UseCase = {
  id: string;
  name: string;
  business: string;
  situation: string;
  agent: string[];
  handoff: string;
  serviceIds: string[];
  transcript: TranscriptLine[];
};

export type Package = {
  id: string;
  name: string;
  audience: string;
  summary: string;
  includes: string[];
  goodFit: string;
};

export type Faq = { question: string; answer: string };

export type PageIntro = { title: string; description: string };
