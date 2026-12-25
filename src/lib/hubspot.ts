import "server-only";

import type { Lead } from "./lead-schema";

type Result = { ok: true } | { ok: false; reason: "config" | "email" | "rejected" };

const CONTACT = "0-1";

export async function submitLead(lead: Lead, pageUri: string): Promise<Result> {
  const portalId = process.env.HUBSPOT_PORTAL_ID;
  const formGuid = process.env.HUBSPOT_FORM_GUID;
  if (!portalId || !formGuid) {
    console.error("Lead: HUBSPOT_PORTAL_ID or HUBSPOT_FORM_GUID is missing.");
    return { ok: false, reason: "config" };
  }

  // The form has no consent field, so the agreement is recorded with the message.
  const consent = `[Agreed to the privacy policy on ${new Date().toISOString()}]`;
  const values = {
    firstname: lead.firstname,
    lastname: lead.lastname,
    email: lead.email,
    company: lead.company,
    phone: lead.phone,
    company_size: lead.company_size,
    message: [lead.message, consent].filter(Boolean).join("\n\n"),
    lead_source: lead.lead_source,
  };

  try {
    const response = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: Object.entries(values)
            .filter(([, value]) => value !== "")
            .map(([name, value]) => ({ objectTypeId: CONTACT, name, value })),
          context: { pageUri },
        }),
        signal: AbortSignal.timeout(10_000),
      },
    );
    if (response.ok) return { ok: true };

    const body: unknown = await response.json().catch(() => null);
    const errors = readErrors(body);
    // HubSpot's messages can repeat what the visitor typed, so log only types and field names.
    console.error(
      `Lead: HubSpot rejected the submission (${response.status}).`,
      errors.map(({ type, field }) => (field ? `${type} ${field}` : type)).join(", "),
    );
    const badEmail = errors.some(
      ({ type }) => type === "INVALID_EMAIL" || type === "BLOCKED_EMAIL",
    );
    return { ok: false, reason: badEmail ? "email" : "rejected" };
  } catch (error) {
    console.error("Lead: could not reach HubSpot.", error instanceof Error ? error.name : "");
    return { ok: false, reason: "rejected" };
  }
}

function readErrors(body: unknown): { type: string; field?: string }[] {
  if (!body || typeof body !== "object" || !("errors" in body) || !Array.isArray(body.errors)) {
    return [];
  }
  return body.errors.map((error: { errorType?: unknown; message?: unknown }) => ({
    type: String(error.errorType ?? "UNKNOWN"),
    field: /fields\.(\w+)/.exec(String(error.message ?? ""))?.[1],
  }));
}
