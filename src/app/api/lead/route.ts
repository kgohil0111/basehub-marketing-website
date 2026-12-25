import { leadForm } from "@/content/contact";
import { submitLead } from "@/lib/hubspot";
import { leadErrors, leadSchema } from "@/lib/lead-schema";
import { rateLimit } from "@/lib/rate-limit";
import { isSameOrigin, readJson } from "@/lib/request";

export const maxDuration = 15;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail("This request isn't allowed.", 403);

  const parsed = leadSchema.safeParse(await readJson(request, 20_000));
  if (!parsed.success) {
    return Response.json(
      { error: "Please check the marked fields.", fields: leadErrors(parsed.error) },
      { status: 400 },
    );
  }

  const lead = parsed.data;
  if (lead.website) return fail(leadForm.error, 400);

  const limit = rateLimit("lead", request, [{ limit: 5, windowMs: 10 * 60_000 }]);
  if (!limit.ok) {
    return fail("Too many messages in a short time. Please try again in a few minutes.", 429, {
      "Retry-After": String(limit.retryAfter),
    });
  }

  // isSameOrigin has already matched this header with our own host.
  const pageUri = new URL(lead.path, request.headers.get("origin")!).toString();
  const result = await submitLead(lead, pageUri);

  if (result.ok) return Response.json({ ok: true });
  if (result.reason === "email") {
    const message = "This email address wasn't accepted. Please use a different one.";
    return Response.json({ error: message, fields: { email: message } }, { status: 422 });
  }
  return fail(leadForm.error, result.reason === "config" ? 503 : 502);
}

function fail(error: string, status: number, headers?: HeadersInit) {
  return Response.json({ error }, { status, headers });
}
