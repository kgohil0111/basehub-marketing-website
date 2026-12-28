import { createUIMessageStreamResponse, streamText, tool, toUIMessageStream } from "ai";
import { z } from "zod";

import { chatCopy } from "@/content/chat";
import { type ChatMessage, chatRequestSchema, LEAD_TOOL } from "@/lib/chat-config";
import { buildInstructions } from "@/lib/chat-prompt";
import { getModel } from "@/lib/llm";
import { getSources, retrieve } from "@/lib/rag/retrieve";
import type { RetrievedChunk } from "@/lib/rag/store";
import { rateLimit } from "@/lib/rate-limit";
import { isSameOrigin, readJson } from "@/lib/request";

export const maxDuration = 40;

const MINUTE = 60_000;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail("This request isn't allowed.", 403);

  const limit = rateLimit("chat", request, [
    { limit: 8, windowMs: MINUTE },
    { limit: 40, windowMs: 24 * 60 * MINUTE },
  ]);
  if (!limit.ok) {
    return fail(
      limit.retryAfter > 120
        ? "You've reached today's limit for this demo. The contact form still works."
        : `That was a lot of questions at once. Please wait ${limit.retryAfter} seconds.`,
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  const parsed = chatRequestSchema.safeParse(await readJson(request, 60_000));
  if (!parsed.success) return fail("That message is empty or too long.", 400);

  const model = getModel();
  if (!model) {
    console.error("Chat: no model configured. Check LLM_PROVIDER, LLM_MODEL and LLM_API_KEY.");
    return fail(chatCopy.errorFallback, 503);
  }

  let chunks: RetrievedChunk[];
  try {
    chunks = await retrieve(parsed.data.messages, request.signal);
  } catch (error) {
    console.error("Chat: retrieval error.", describe(error));
    return fail(chatCopy.errorFallback, 503);
  }
  const sources = getSources(chunks);

  const result = streamText({
    model,
    instructions: buildInstructions(parsed.data.path, chunks),
    messages: parsed.data.messages,
    tools: {
      // No execute function: the browser shows the form and the visitor submits it.
      [LEAD_TOOL]: tool({
        description:
          "Shows the contact form inside the chat. Use it when the visitor wants to buy, start a project, get a quote, book a call, talk to a person or leave their details.",
        inputSchema: z.object({}),
      }),
    },
    temperature: 0.2,
    maxOutputTokens: 600,
    maxRetries: 0,
    abortSignal: AbortSignal.any([request.signal, AbortSignal.timeout(25_000)]),
    providerOptions: { groq: { reasoningEffort: "low", reasoningFormat: "hidden" } },
    onError: ({ error }) => console.error("Chat: model error.", describe(error)),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      sendReasoning: false,
      messageMetadata: ({ part }) =>
        part.type === "start" ? ({ sources } satisfies ChatMessage["metadata"]) : undefined,
      onError: (error) => (isBusy(error) ? chatCopy.errorBusy : chatCopy.errorFallback),
    }),
  });
}

function fail(error: string, status: number, headers?: HeadersInit) {
  return Response.json({ error }, { status, headers });
}

function isBusy(error: unknown) {
  return error instanceof Error && "statusCode" in error && error.statusCode === 429;
}

function describe(error: unknown) {
  if (!(error instanceof Error)) return "unknown";
  const status = "statusCode" in error ? ` (${String(error.statusCode)})` : "";
  return `${error.name}${status}: ${error.message}`;
}
