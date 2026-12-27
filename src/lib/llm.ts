import "server-only";

import { createGroq } from "@ai-sdk/groq";
import { createOpenAI } from "@ai-sdk/openai";
import { wrapLanguageModel } from "ai";

/**
 * Chooses the model from env variables:
 * LLM_PROVIDER        groq (default), openai or openrouter
 * LLM_MODEL           model id at that provider
 * LLM_FALLBACK_MODEL  optional second model, used when the first one is busy or fails
 * LLM_API_KEY         falls back to GROQ_API_KEY, OPENAI_API_KEY or OPENROUTER_API_KEY
 */
export function getModel() {
  const provider = process.env.LLM_PROVIDER || "groq";
  const create = getProvider(provider);
  if (!create) return null;

  const isGroq = provider === "groq";
  const id = process.env.LLM_MODEL || (isGroq ? "openai/gpt-oss-120b" : undefined);
  const fallbackId = process.env.LLM_FALLBACK_MODEL ?? (isGroq ? "openai/gpt-oss-20b" : undefined);
  if (!id) return null;
  if (!fallbackId || fallbackId === id) return create(id);

  const fallback = create(fallbackId);
  return wrapLanguageModel({
    model: create(id),
    middleware: {
      wrapStream: async ({ doStream, params }) => {
        try {
          return await doStream();
        } catch (error) {
          if (params.abortSignal?.aborted) throw error;
          return fallback.doStream(params);
        }
      },
    },
  });
}

function getProvider(provider: string) {
  const key = process.env.LLM_API_KEY;
  switch (provider) {
    case "groq": {
      const apiKey = key || process.env.GROQ_API_KEY;
      return apiKey ? (id: string) => createGroq({ apiKey })(id) : null;
    }
    case "openai": {
      const apiKey = key || process.env.OPENAI_API_KEY;
      return apiKey ? (id: string) => createOpenAI({ apiKey })(id) : null;
    }
    case "openrouter": {
      const apiKey = key || process.env.OPENROUTER_API_KEY;
      const baseURL = "https://openrouter.ai/api/v1";
      return apiKey ? (id: string) => createOpenAI({ apiKey, baseURL }).chat(id) : null;
    }
    default:
      return null;
  }
}
