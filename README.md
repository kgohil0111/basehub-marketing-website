# Northdesk AI

A portfolio concept site for a fictional agency that builds AI agents. The chat agent and the lead form are real.

Built with Next.js, React, Tailwind CSS, the Vercel AI SDK, OpenAI embeddings, Neon Postgres with pgvector, and HubSpot Forms.

## Setup

You need Node 26 and Yarn 1.22.

```bash
yarn install
cp .env.example .env.local   # skip this if you already have .env.local
yarn ingest                  # builds the search index
yarn dev
```

Then open http://localhost:3000.

## Environment variables

All of them are used on the server only.

| Name | What it does |
|---|---|
| `LLM_PROVIDER` | `groq` (default), `openai` or `openrouter` |
| `LLM_MODEL` | Main model. On Groq the default is `openai/gpt-oss-120b` |
| `LLM_FALLBACK_MODEL` | Used when the main model is busy or fails. On Groq the default is `openai/gpt-oss-20b` |
| `LLM_API_KEY` | Key for the provider. If empty, `GROQ_API_KEY`, `OPENAI_API_KEY` or `OPENROUTER_API_KEY` is used |
| `OPENAI_API_KEY` | Embeddings, whichever chat provider is used |
| `DATABASE_URL` | Neon Postgres connection string, for the vector store |
| `HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_GUID` | The HubSpot form that receives leads |

## How the chat answers (RAG)

1. `yarn ingest` splits the site content into one chunk per topic, embeds each one with `text-embedding-3-small` and stores them in the `knowledge_chunks` table.
2. For each message, the question is embedded with the same model and pgvector returns the six closest chunks.
3. The chat model answers from those chunks only, and the best matches are shown as sources.

Run `yarn ingest` after changing anything in `src/content/`. It replaces the whole index in one transaction. Without an index, the chat shows an error.

## Where things are

- `src/content/`: all site copy. The pages and the search index are both built from it
- `src/content/knowledge.ts`: splits the content into chunks
- `src/lib/rag/`: embeddings, vector store and retrieval
- `scripts/ingest.ts`: builds the index
- `src/lib/chat-prompt.ts`: the agent's rules
- `src/components/chat/`: the shared conversation, chat panel and launcher
- `src/components/lead-form.tsx`: the form used on `/contact` and in the chat
- `src/app/api/chat`, `src/app/api/lead`: server routes
- `src/app/globals.css`: theme variables

## Good to know

- The values in `companySizes` (`src/content/contact.ts`) must match the internal values of the HubSpot dropdown.
- Rate limits are kept in memory, so they reset when a server instance restarts. Use a shared store such as Redis for a strict limit.

## Credits

Theme: [Darkmatter](https://21st.dev/community/themes/darkmatter). The hero layout and pipeline are adapted from [this 21st.dev component](https://21st.dev/@themeocean/components/ai-automation-agency-hero-with-interactive-agent-pipeline).
