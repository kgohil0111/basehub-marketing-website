import "server-only";

import type { ChatRequest, ChatSource } from "@/lib/chat-config";
import { embedTexts } from "./embeddings";
import { searchChunks, type RetrievedChunk } from "./store";

const TOP_K = 6;
const MAX_SOURCES = 3;
/** Weaker matches still reach the model, but aren't shown to the visitor as a source. */
const MIN_SOURCE_SIMILARITY = 0.35;
const TIMEOUT = 8_000;

export async function retrieve(messages: ChatRequest["messages"], requestSignal: AbortSignal) {
  const signal = AbortSignal.any([requestSignal, AbortSignal.timeout(TIMEOUT)]);
  const chunks = await searchChunks(await embedTexts(getQueries(messages), signal), TOP_K, signal);
  if (!chunks.length) throw new Error("The knowledge index is empty. Run `yarn ingest`.");
  return chunks;
}

/**
 * Searches for the question alone, and together with the one before it.
 * The second query gives follow-ups such as "how long does that take?" a subject.
 */
function getQueries(messages: ChatRequest["messages"]) {
  const questions = messages.filter((m) => m.role === "user").map((m) => m.content);
  const latest = questions.at(-1) ?? "";
  const previous = questions.at(-2);
  return previous ? [latest, `${previous}\n${latest}`] : [latest];
}

/** The best matches for the visitor, one per link. */
export function getSources(chunks: RetrievedChunk[]): ChatSource[] {
  const byUrl = new Map<string, ChatSource>();
  for (const { title, url, similarity } of chunks) {
    if (similarity >= MIN_SOURCE_SIMILARITY && !byUrl.has(url)) byUrl.set(url, { title, url });
  }
  return [...byUrl.values()].slice(0, MAX_SOURCES);
}
