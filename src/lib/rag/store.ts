import "server-only";

import { neon } from "@neondatabase/serverless";

import type { KnowledgeChunk } from "@/content/types";
import { EMBEDDING_DIMENSIONS } from "./embeddings";

export type RetrievedChunk = KnowledgeChunk & { similarity: number };

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. It is needed for the vector store.");
  return neon(url);
}

// pgvector reads vectors in the form "[0.1,0.2]", which is also how JSON writes an array.
const toVector = (embedding: number[]) => JSON.stringify(embedding);

/** Swaps the whole index in one transaction, so the chat never sees a half-filled one. */
export async function replaceChunks(rows: (KnowledgeChunk & { embedding: number[] })[]) {
  const sql = getSql();
  await sql`CREATE EXTENSION IF NOT EXISTS vector`;
  await sql.query(
    `CREATE TABLE IF NOT EXISTS knowledge_chunks (
      id text PRIMARY KEY,
      title text NOT NULL,
      url text NOT NULL,
      content text NOT NULL,
      embedding vector(${EMBEDDING_DIMENSIONS}) NOT NULL
    )`,
  );
  await sql.transaction([
    sql`DELETE FROM knowledge_chunks`,
    ...rows.map(
      (row) => sql`
        INSERT INTO knowledge_chunks (id, title, url, content, embedding)
        VALUES (${row.id}, ${row.title}, ${row.url}, ${row.content}, ${toVector(row.embedding)}::vector)`,
    ),
  ]);
}

/**
 * Finds the chunks closest in meaning to any of the queries, best first.
 * <=> is pgvector's cosine distance. The scan is exact: with a few dozen rows an
 * approximate index (HNSW) would add nothing. Add one if this grows to many thousands.
 */
export async function searchChunks(embeddings: number[][], limit: number, signal?: AbortSignal) {
  const sql = getSql();
  const rows = await sql.query(
    `SELECT c.id, c.title, c.url, c.content, 1 - MIN(c.embedding <=> q.v::vector) AS similarity
     FROM knowledge_chunks c CROSS JOIN unnest($1::text[]) AS q(v)
     GROUP BY c.id
     ORDER BY similarity DESC
     LIMIT $2`,
    [embeddings.map(toVector), limit],
    { fetchOptions: { signal } },
  );
  return rows as RetrievedChunk[];
}
