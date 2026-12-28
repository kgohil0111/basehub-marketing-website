import type { UIMessage } from "ai";
import { z } from "zod";

export const MAX_MESSAGE_LENGTH = 500;
export const MAX_HISTORY = 10;
export const LEAD_TOOL = "show_lead_form";

export const chatRequestSchema = z.object({
  path: z
    .string()
    .max(100)
    .regex(/^\/[a-z0-9/-]*$/)
    .catch("/"),
  messages: z
    .array(
      z.discriminatedUnion("role", [
        z.object({
          role: z.literal("user"),
          content: z.string().trim().min(1).max(MAX_MESSAGE_LENGTH),
        }),
        z.object({ role: z.literal("assistant"), content: z.string().trim().min(1).max(4000) }),
      ]),
    )
    .min(1)
    .max(MAX_HISTORY)
    .refine((messages) => messages.at(-1)?.role === "user"),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

/** A page the answer was based on, shown under the reply. */
export type ChatSource = { title: string; url: string };
export type ChatMessage = UIMessage<{ sources?: ChatSource[] }>;
