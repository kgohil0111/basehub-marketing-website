import "server-only";

import { createOpenAI } from "@ai-sdk/openai";
import { embedMany } from "ai";

/** Questions and chunks must use the same model. After changing it, run `yarn ingest` again. */
const EMBEDDING_MODEL = "text-embedding-3-small";
export const EMBEDDING_DIMENSIONS = 1536;

export async function embedTexts(values: string[], abortSignal?: AbortSignal) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OPENAI_API_KEY is not set. It is needed for embeddings.");

  const { embeddings } = await embedMany({
    model: createOpenAI({ apiKey }).embeddingModel(EMBEDDING_MODEL),
    values,
    maxRetries: 1,
    abortSignal,
  });
  return embeddings;
}
