import { z } from "zod";

import { companySizes } from "@/content/contact";

const sizes = companySizes.map((size) => size.value);
const text = (max: number) => z.string().trim().max(max, `Please use at most ${max} characters.`);

export const leadSchema = z.object({
  firstname: text(100),
  lastname: text(100),
  email: z.string().trim().max(254).pipe(z.email("Enter an email address, like name@example.com.")),
  company: text(200),
  company_size: z
    .string()
    .refine((value) => value === "" || sizes.includes(value), "Choose a size from the list."),
  phone: text(40).refine(
    (value) => value === "" || /^[+\d][\d\s().-]{5,}$/.test(value),
    "Enter a phone number, or leave this empty.",
  ),
  message: text(2000),
  consent: z.literal(true, "Please agree to the privacy policy so we can reply."),
  lead_source: z.enum(["contact_form", "chat_agent"]),
  path: z
    .string()
    .max(200)
    .regex(/^\/[\w/-]*$/)
    .catch("/"),
  /** Honeypot. People never see this field, so only bots fill it in. */
  website: z.string().max(500),
});

export type Lead = z.infer<typeof leadSchema>;
export type LeadErrors = Partial<Record<keyof Lead, string>>;

export function leadErrors(error: z.ZodError): LeadErrors {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0]);
    errors[field] ??= issue.message;
  }
  return errors;
}
