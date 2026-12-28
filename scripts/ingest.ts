// Embeds the site content and stores it in Postgres. Run with `yarn ingest`.
import { knowledgeChunks } from "@/content/knowledge";
import { embedTexts } from "@/lib/rag/embeddings";
import { replaceChunks } from "@/lib/rag/store";

async function main() {
  console.log(`Embedding ${knowledgeChunks.length} chunks`);
  // The title carries much of the meaning, above all for the FAQ, so it is embedded too.
  const embeddings = await embedTexts(knowledgeChunks.map((c) => `${c.title}\n${c.content}`));

  await replaceChunks(
    knowledgeChunks.map((chunk, i) => {
      const embedding = embeddings[i];
      if (!embedding) throw new Error(`No embedding for ${chunk.id}`);
      return { ...chunk, embedding };
    }),
  );
  console.log(`Stored ${knowledgeChunks.length} chunks in knowledge_chunks`);
}

main().catch((error) => {
  console.error("Ingest failed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
